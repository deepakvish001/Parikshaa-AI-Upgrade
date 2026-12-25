import sys


def seat_circle(n, friends, partners):
    # friends and partners are lists of pairs (x, y), members count from 1. Return the circle as a list.
    need = n + len(partners)
    never = n * n
    since = [[never] * (n + 1) for _ in range(n + 1)]  # 0: friends today, t: since introduction t
    known = [0] * (n + 1)
    for x, y in friends:
        since[x][y] = since[y][x] = 0
        known[x] += 1
        known[y] += 1
    meetings = []
    todo = list(range(1, n + 1))
    waiting = [True] * (n + 1)
    while todo:
        x = todo.pop()
        waiting[x] = False
        for y in range(1, n + 1):
            if y != x and since[x][y] == never and known[x] + known[y] >= need:
                meetings.append((x, y))
                since[x][y] = since[y][x] = len(meetings)
                known[x] += 1
                known[y] += 1
                for z in (x, y):
                    if not waiting[z]:
                        waiting[z] = True
                        todo.append(z)

    beside = [[] for _ in range(n + 1)]
    for x, y in partners:
        beside[x].append(y)
        beside[y].append(x)
    circle = []
    seated = [False] * (n + 1)
    for start in range(1, n + 1):
        x = start
        if len(beside[x]) == 2:
            continue
        while x and not seated[x]:
            seated[x] = True
            circle.append(x)
            x = next((z for z in beside[x] if not seated[z]), 0)

    for t in range(len(meetings), 0, -1):
        v, u = meetings[t - 1]
        i = circle.index(v)  # viz: undo
        if circle[i - 1] != u:
            v, u = u, v
            i = circle.index(v)
        if circle[i - 1] == u:
            circle = circle[i:] + circle[:i]
            for j in range(n - 1):
                x, y = circle[j], circle[j + 1]
                if since[x][u] < t and since[y][v] < t and y not in beside[x]:
                    break
            circle[:j + 1] = circle[:j + 1][::-1]
    return circle


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m + q)]
    print(*seat_circle(n, pairs[:m], pairs[m:]))


main()
