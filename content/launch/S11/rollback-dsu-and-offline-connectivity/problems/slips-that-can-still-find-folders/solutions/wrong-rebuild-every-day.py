import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    subject = data[3:3 + n]
    amount = data[3 + n:3 + 2 * n]
    rest = data[3 + 2 * n:]
    out = []
    for day in range(d + 1):
        near = [[] for _ in range(n)]
        for i in range(day, m):
            u, v = rest[2 * i] - 1, rest[2 * i + 1] - 1
            near[u].append(v)
            near[v].append(u)
        seen = [False] * n
        total = 0
        for s in range(n):
            if seen[s]:
                continue
            seen[s] = True
            stack = [s]
            folders, slips = {}, {}
            while stack:
                u = stack.pop()
                where = folders if amount[u] > 0 else slips
                where[subject[u]] = where.get(subject[u], 0) + abs(amount[u])
                for v in near[u]:
                    if not seen[v]:
                        seen[v] = True
                        stack.append(v)
            for key, value in folders.items():
                total += value * slips.get(key, 0)
        out.append(total)
    print(*out)


main()
