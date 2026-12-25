import sys
from bisect import bisect_left


def count_jumps(n, need):
    # Return a list: for each value in need, how many jumps light at least that many marks.
    pairs = [(1, 1)]  # (divisor, phi of the divisor)
    rest, p = n, 2
    while p * p <= rest:
        if rest % p == 0:
            grown = list(pairs)
            power = 1
            while rest % p == 0:
                rest //= p
                step = power * p - power
                power *= p
                grown += [(d * power, f * step) for d, f in pairs]
            pairs = grown
        p += 1
    if rest > 1:
        pairs = pairs + [(d * rest, f * (rest - 1)) for d, f in pairs]
    pairs.sort()
    marks = [d for d, _ in pairs]
    tail = [0] * (len(pairs) + 1)
    for i in range(len(pairs) - 1, -1, -1):
        tail[i] = tail[i + 1] + pairs[i][1]  # viz: add
    out = []
    for value in need:
        total = 0
        for d, f in pairs:
            if d >= value:
                total += f
        out.append(total)
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    print(*count_jumps(n, [int(x) for x in data[2:2 + q]]))


main()
