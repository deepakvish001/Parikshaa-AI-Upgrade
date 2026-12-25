import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    ends = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    for mask in range(1 << m):
        diff = {}
        for i, (u, v) in enumerate(ends):
            if mask >> i & 1:
                u, v = v, u
            diff[u] = diff.get(u, 0) + 1
            diff[v] = diff.get(v, 0) - 1
        if all(-1 <= d <= 1 for d in diff.values()):
            print("".join("<" if mask >> i & 1 else ">" for i in range(m)))
            return


main()
