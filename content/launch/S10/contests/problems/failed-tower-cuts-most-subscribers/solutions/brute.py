import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = [0] + [int(x) for x in data[2 : n + 2]]
    fibre = data[n + 2]
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[n + 3 + 2 * i]), int(data[n + 4 + 2 * i])
        adj[u].append(v)
        adj[v].append(u)
    best, lost = 0, -1
    for gone in range(1, n + 1):
        todo = [i for i in range(1, n + 1) if fibre[i - 1] == "1" and i != gone]
        seen = set(todo)
        while todo:
            at = todo.pop()
            for to in adj[at]:
                if to != gone and to not in seen:
                    seen.add(to)
                    todo.append(to)
        total = sum(s[i] for i in range(1, n + 1) if i not in seen)
        if total > lost:
            best, lost = gone, total
    print(best, lost)


main()
