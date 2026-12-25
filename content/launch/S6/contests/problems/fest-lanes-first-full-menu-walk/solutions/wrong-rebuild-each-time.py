import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[0], data[1], data[2]
    kind = data[3:3 + n]
    rest = data[3 + n:]
    near = [[] for _ in range(n)]
    for opened in range(m + 1):
        if opened:
            a, b = rest[2 * opened - 2] - 1, rest[2 * opened - 1] - 1
            near[a].append(b)
            near[b].append(a)
        seen = [False] * n
        for start in range(n):
            if seen[start]:
                continue
            seen[start] = True
            stack = [start]
            sold = set()
            while stack:
                u = stack.pop()
                sold.add(kind[u])
                for v in near[u]:
                    if not seen[v]:
                        seen[v] = True
                        stack.append(v)
            if len(sold) == k:
                print(opened)
                return
    print(-1)


main()
