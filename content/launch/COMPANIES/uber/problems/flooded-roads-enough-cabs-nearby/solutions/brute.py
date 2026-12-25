import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, d, q = next(data), next(data), next(data), next(data)
    drivers = [0] + [next(data) for _ in range(n)]
    roads = [(next(data), next(data)) for _ in range(m)]
    closed = [next(data) - 1 for _ in range(d)]
    for _ in range(q):
        u, k = next(data), next(data)
        answer = -1
        for t in range(d, -1, -1):
            gone = set(closed[:t])
            near = [[] for _ in range(n + 1)]
            for i, (a, b) in enumerate(roads):
                if i not in gone:
                    near[a].append(b)
                    near[b].append(a)
            seen = {u}
            stack = [u]
            while stack:
                x = stack.pop()
                for y in near[x]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
            if sum(drivers[x] for x in seen) >= k:
                answer = t
                break
        print(answer)


main()
