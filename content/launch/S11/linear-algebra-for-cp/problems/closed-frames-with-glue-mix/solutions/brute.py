import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q = data[0], data[1], data[2]
    rods = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    tally = {}
    for mask in range(1 << m):
        ends = [0] * (n + 1)
        mix = 0
        for i in range(m):
            if mask >> i & 1:
                u, v, w = rods[i]
                ends[u] ^= 1
                ends[v] ^= 1
                mix ^= w
        if not any(ends):
            tally[mix] = tally.get(mix, 0) + 1
    print(*[tally.get(t, 0) % 1000000007 for t in data[3 + 3 * m:]])


main()
