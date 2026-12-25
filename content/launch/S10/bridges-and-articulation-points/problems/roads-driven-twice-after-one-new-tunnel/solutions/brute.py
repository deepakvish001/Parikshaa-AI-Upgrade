import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    roads = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    rest = data[3 + 2 * m:]
    for j in range(q):
        a, b, x, y = rest[4 * j:4 * j + 4]
        total = 0
        for closed in range(m):
            adj = [[] for _ in range(n + 1)]
            for i, (u, v) in enumerate(roads + [(x, y)]):
                if i != closed:
                    adj[u].append(v)
                    adj[v].append(u)
            seen = {a}
            stack = [a]
            while stack:
                for u in adj[stack.pop()]:
                    if u not in seen:
                        seen.add(u)
                        stack.append(u)
            if b not in seen:
                total += 1
        print(total)


main()
