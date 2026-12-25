import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[3:3 + n]
    pairs = [((1 << 30) - 1, 0)]
    for v in a:
        pairs += [(x & v, y | v) for x, y in pairs]
    total = {}
    for p in pairs[1:]:
        total[p] = total.get(p, 0) + 1
    rest = data[3 + n:]
    print(*[total.get((rest[2 * i], rest[2 * i + 1]), 0) % 1000000007 for i in range(q)])


main()
