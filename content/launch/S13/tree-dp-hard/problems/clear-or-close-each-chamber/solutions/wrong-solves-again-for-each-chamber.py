import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit = data[0], data[1]
    days = [0] + data[2:n + 2]
    coal = [0] + data[n + 2:2 * n + 2]
    up = [0, 0] + data[2 * n + 2:]
    size = [0] + [1] * n
    for v in range(n, 1, -1):
        size[up[v]] += size[v]
    place, room, at = [0] * (n + 1), [0] * (n + 1), [0] * n
    for v in range(1, n + 1):
        if v > 1:
            place[v] = room[up[v]]
            room[up[v]] += size[v]
        room[v] = place[v] + 1
        at[place[v]] = v

    def solve(forced, closed):
        tail = [None] * (n + 1)
        tail[n] = [0] * (limit + 1)
        for x in range(n - 1, -1, -1):
            v = at[x]
            near, far = tail[x + 1], tail[x + size[v]]
            if v in forced:
                far = [-10 ** 9] * (limit + 1)
            if v == closed:
                near = [-10 ** 9] * (limit + 1)
            c, a = days[v], coal[v]
            tail[x] = [max(far[d], near[d - c] + a) if d >= c else far[d] for d in range(limit + 1)]
        return tail[0][limit]

    for i in range(1, n + 1):
        way, v = set(), i
        while v:
            way.add(v)
            v = up[v]
        print(max(-1, solve(way, 0)), solve(set(), i))


main()
