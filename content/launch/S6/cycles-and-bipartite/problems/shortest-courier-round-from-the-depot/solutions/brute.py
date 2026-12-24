import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    near = [set() for _ in range(n + 1)]
    for i in range(m):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        near[u].add(v)
        near[v].add(u)
    best = [n + 1]

    def go(u, seen, length):
        for v in near[u]:
            if v == 1 and length >= 2:
                best[0] = min(best[0], length + 1)
            elif v != 1 and v not in seen and length + 1 < best[0]:
                seen.add(v)
                go(v, seen, length + 1)
                seen.remove(v)

    go(1, {1}, 0)
    print(best[0] if best[0] <= n else -1)


main()
