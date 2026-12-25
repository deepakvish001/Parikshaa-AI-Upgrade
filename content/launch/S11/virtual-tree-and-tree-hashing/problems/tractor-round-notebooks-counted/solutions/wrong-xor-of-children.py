import sys


def count_records(n, parent):
    # parent[i] is the junction above i, for i = 2..n. Return the count modulo 1000000007.
    mod = 1000000007
    inverse = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inverse[i] = (mod - mod // i) * inverse[mod % i] % mod
    below = [[] for _ in range(n + 1)]
    name = [0] * (n + 1)
    known = {}
    ways = 1
    for v in range(n, 0, -1):
        kids = sorted(below[v])
        run, last = 0, None
        for i, shape in enumerate(kids, 1):
            run = run + 1 if shape == last else 1
            last = shape
            ways = ways * i % mod * inverse[run] % mod
        mixed = 0
        for k in kids:
            mixed ^= k
        name[v] = (mixed + 0x9E3779B97F4A7C15) * 0xBF58476D1CE4E5B9 % ((1 << 61) - 1)
        if v > 1:
            below[parent[v]].append(name[v])
    return ways


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:]]
    print(count_records(n, parent))


main()
