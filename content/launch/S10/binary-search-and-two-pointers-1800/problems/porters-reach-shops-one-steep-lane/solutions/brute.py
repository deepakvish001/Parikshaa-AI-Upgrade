import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, p = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + 2 * n]
    rest = data[3 + 2 * n:]
    lanes = [rest[3 * i:3 * i + 3] for i in range(m)]
    for x in [0] + sorted({s for _, _, s in lanes}):
        for ramp in range(-1, m):
            near = [[] for _ in range(n)]
            for j, (u, v, s) in enumerate(lanes):
                if s <= x or j == ramp:
                    near[u - 1].append(v - 1)
                    near[v - 1].append(u - 1)
            seen = [False] * n
            sent = 0
            for start in range(n):
                if seen[start]:
                    continue
                seen[start] = True
                todo = [start]
                porters, wanted = 0, 0
                while todo:
                    at = todo.pop()
                    porters += a[at]
                    wanted += b[at]
                    for nxt in near[at]:
                        if not seen[nxt]:
                            seen[nxt] = True
                            todo.append(nxt)
                sent += min(porters, wanted)
            if sent >= p:
                print(x)
                return
    print(-1)


main()
