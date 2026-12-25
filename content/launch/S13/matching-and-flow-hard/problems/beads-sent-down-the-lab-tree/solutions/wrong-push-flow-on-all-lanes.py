import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    boss = [0, 0] + data[1:n]
    make, need, lane = data[n:2 * n], data[2 * n:3 * n], data[3 * n:4 * n]
    room = [dict() for _ in range(n + 2)]
    end = n + 1

    def join(x, y, c):
        room[x][y] = room[x].get(y, 0) + c
        room[y].setdefault(x, 0)

    for v in range(1, n + 1):
        join(0, v, make[v - 1])
        join(v, end, need[v - 1])
        up = boss[v]
        while up:
            join(up, v, lane[up - 1])
            up = boss[up]
    flow = 0
    while True:
        came = {0: None}
        queue = [0]
        for x in queue:
            for y, c in room[x].items():
                if c > 0 and y not in came:
                    came[y] = x
                    queue.append(y)
        if end not in came:
            break
        steps, y = [], end
        while came[y] is not None:
            steps.append((came[y], y))
            y = came[y]
        push = min(room[x][y] for x, y in steps)
        for x, y in steps:
            room[x][y] -= push
            room[y][x] += push
        flow += push
    print(flow)


main()
