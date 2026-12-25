import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    pairs = [(rest[2 * i] - 1, rest[2 * i + 1] - 1) for i in range(m)]
    for mask in range(1 << n):
        inside = [0] * n
        for u, v in pairs:
            if mask >> u & 1 == mask >> v & 1:
                inside[u] += 1
                inside[v] += 1
        if all(inside[i] <= (b[i] if mask >> i & 1 else a[i]) for i in range(n)):
            print("".join("B" if mask >> i & 1 else "A" for i in range(n)))
            return


main()
