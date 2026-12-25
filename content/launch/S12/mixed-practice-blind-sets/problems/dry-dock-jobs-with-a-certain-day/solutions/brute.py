import sys


def reach(start, adj):
    seen = {start}
    todo = [start]
    while todo:
        x = todo.pop()
        for y in adj[x]:
            if y not in seen:
                seen.add(y)
                todo.append(y)
    return seen


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    after = [[] for _ in range(n + 1)]
    before = [[] for _ in range(n + 1)]
    rules = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    for a, b in rules:
        after[a].append(b)
        before[b].append(a)
    for a, b in rules:
        if a in reach(b, after):
            print(-1)
            return
    found = []
    for job in range(1, n + 1):
        later = reach(job, after)
        earlier = reach(job, before)
        if len(later) + len(earlier) - 1 == n:
            found.append((len(earlier), job))
    found.sort()
    print(len(found))
    if found:
        print(*[job for _, job in found])


main()
