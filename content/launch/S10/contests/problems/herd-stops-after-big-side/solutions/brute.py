import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    adj = [[] for _ in range(n + 1)]
    for i in range(1, len(data), 2):
        u, v = data[i], data[i + 1]
        adj[u].append(v)
        adj[v].append(u)

    def side(at, to):
        seen = {at, to}
        todo = [to]
        for x in todo:
            for y in adj[x]:
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
        return len(todo)

    answer = []
    for start in range(1, n + 1):
        at, came = start, 0
        while True:
            options = [(-side(at, y), y) for y in adj[at] if y != came]
            if not options:
                break
            came, at = at, min(options)[1]
        answer.append(at)
    print(*answer)


main()
