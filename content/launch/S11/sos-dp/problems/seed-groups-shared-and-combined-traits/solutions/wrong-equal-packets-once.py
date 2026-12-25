import sys
from operator import add, sub

MOD = 1000000007


def add_up(none, every, free):
    return map(add, none, every)


def take_away(none, every, free):
    return map(sub, free, map(add, none, every))


def combine(v, m, fn):
    # replace the digit 2 slice by fn(digit 0, digit 1, digit 2) for every ternary digit
    total = len(v)
    step = 1
    for _ in range(m):
        block = 3 * step
        if step * step < total:
            for off in range(step):
                v[off + 2 * step::block] = fn(v[off::block], v[off + step::block], v[off + 2 * step::block])
        else:
            for start in range(0, total, block):
                v[start + 2 * step:start + block] = fn(v[start:start + step], v[start + step:start + 2 * step], v[start + 2 * step:start + block])
        step = block


def exact_groups(m, a, orders):
    code = [0] * (1 << m)
    for s in range(1, 1 << m):
        low = s & -s
        code[s] = code[s - low] + 3 ** (low.bit_length() - 1)
    cnt = [0] * (3 ** m)
    for x in set(a):
        cnt[code[x]] += 1
    combine(cnt, m, add_up)
    power = [1] * (len(a) + 1)
    for i in range(1, len(power)):
        power[i] = power[i - 1] * 2 % MOD
    groups = [power[c] - 1 for c in cnt]
    combine(groups, m, take_away)
    found = [0] * len(orders)
    for i, (x, y) in enumerate(orders):
        ways = 0 if x & ~y else groups[code[x] + 2 * code[y ^ x]] % MOD
        found[i] = ways  # viz: order
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, m = data[0], data[1], data[2]
    a = data[3:3 + n]
    rest = data[3 + n:]
    print(*exact_groups(m, a, [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]))


main()
