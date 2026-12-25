import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = [0] + [int(x) for x in data[2:n + 2]]
    out = [[] for _ in range(n + 1)]
    for k in range(m):
        u, v = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
        out[u].append(v)
    ok = [False] * (n + 1)
    ok[n] = True
    for u in range(n - 1, 0, -1):
        ok[u] = any(ok[v] for v in out[u])
    if not ok[1]:
        print(-1)
        return
    at, seen = 1, [s[1]]
    while at != n:
        at = max((v for v in out[at] if ok[v]), key=lambda v: s[v])
        seen.append(s[at])
    print(sorted(seen)[(len(seen) - 1) // 2])


main()
