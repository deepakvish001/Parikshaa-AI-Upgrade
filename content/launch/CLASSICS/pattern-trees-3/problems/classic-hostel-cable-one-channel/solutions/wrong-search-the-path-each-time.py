import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b, c = map(int, data[2 + 3 * i:5 + 3 * i])
        near[a].append((b, c))
        near[b].append((a, c))
    at = 3 * n - 1
    for i in range(q):
        u, v = int(data[at + 2 * i]), int(data[at + 2 * i + 1])
        came = {u: None}
        todo = [u]
        while v not in came:
            room = todo.pop()
            for other, c in near[room]:
                if other not in came:
                    came[other] = (room, c)
                    todo.append(other)
        seen = []
        room = v
        while room != u:
            room, c = came[room]
            seen.append(c)
        print(len(seen) - max((seen.count(c) for c in set(seen)), default=0))


main()
