import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[0], data[1], data[2]
    links = [[] for _ in range(n + 1)]
    for k in range(m):
        u, v, w = data[3 + 3 * k:6 + 3 * k]
        time = {v: 0}
        todo = [v]
        while todo:
            a = todo.pop()
            for b, gap in links[a]:
                if b not in time:
                    time[b] = time[a] + gap
                    todo.append(b)
        if (u != v or w == 0) and (u not in time or time[u] == w):
            links[v].append((u, w))
            links[u].append((v, -w))
        seen = set()
        total = 0
        for start in range(1, n + 1):
            if start in seen:
                continue
            group = {start: 0}
            todo = [start]
            while todo:
                a = todo.pop()
                for b, gap in links[a]:
                    if b not in group:
                        group[b] = group[a] + gap
                        todo.append(b)
            seen.update(group)
            times = list(group.values())
            for i in range(len(times)):
                for j in range(i):
                    if abs(times[i] - times[j]) == d:
                        total += 1
        print(total)


main()
