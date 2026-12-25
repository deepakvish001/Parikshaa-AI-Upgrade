import sys
from operator import mul

MOD = 1000000007
WIDE = 72  # bits for each coefficient of a packed polynomial


def risky_tags(B, L, k, c, t):
    size = k * k
    # coefficient j of an entry counts the ways with j different places
    keep = (1 << (WIDE * (t + 1))) - 1
    one = (1 << WIDE) - 1

    def clean(value):
        value &= keep
        out = 0
        for j in range(t + 1):
            out |= (value >> (WIDE * j) & one) % MOD << (WIDE * j)
        return out

    def times(a, b):
        columns = list(zip(*b))
        return [[clean(sum(map(mul, row, col))) for col in columns] for row in a]

    low, high = [], []
    for carry in range(k):
        for a in range(B):
            out, digit = divmod(k * a + carry, B)
            low.append((carry, out, a, digit))  # viz: low
            high.append((out, carry, a, digit))

    step = [[0] * size for _ in range(size)]
    for into, out, a, v in low:
        for need, guess, b, w in high:
            miss = 1 if v != b or w != a else 0
            if miss <= t:
                step[into * k + need][out * k + guess] += 1 << (WIDE * miss)

    row = [[0] * size]
    row[0][c * k] = 1
    pairs = L // 2
    while pairs:
        if pairs & 1:
            row = times(row, step)
        pairs >>= 1
        if pairs:
            step = times(step, step)

    answer = 0
    for carry in range(k):
        for need in range(k):
            value = row[0][carry * k + need]
            ways = [value >> (WIDE * j) & one for j in range(t + 1)]
            if L % 2 == 0:
                if carry == need:
                    answer += sum(ways)
                continue
            for a in range(B):
                out, digit = divmod(k * a + carry, B)
                if out == need:
                    miss = 1 if digit != a else 0
                    answer += sum(ways[:t + 1 - miss])
    return answer % MOD


def main():
    B, L, k, c, t = map(int, sys.stdin.read().split())
    print(risky_tags(B, L, k, c, t))


main()
