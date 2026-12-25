import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    out = [[] for _ in range(n)]
    for day in range(1, m + 1):
        u, v = int(data[1 + 2 * day]) - 1, int(data[2 + 2 * day]) - 1
        out[u].append(v)
        reach = []
        for s in range(n):
            seen = {s}
            todo = [s]
            while todo:
                x = todo.pop()
                for y in out[x]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            reach.append(seen)
        if any(sum(1 for t in reach[s] if s in reach[t]) >= k for s in range(n)):
            print(day)
            return
    print(-1)


main()
