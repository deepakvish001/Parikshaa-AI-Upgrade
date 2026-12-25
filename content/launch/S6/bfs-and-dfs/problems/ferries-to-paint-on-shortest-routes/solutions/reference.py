import sys


def ferries_to_paint(n, u, v, a, b):
    # Return the numbers of the ferries on some shortest route, in increasing order.
    ferry = [[] for _ in range(n + 1)]
    for x, y in zip(u, v):
        ferry[x].append(y)
        ferry[y].append(x)

    def counts(start):
        rides = [-1] * (n + 1)
        rides[start] = 0
        queue = [start]
        for x in queue:
            for y in ferry[x]:
                if rides[y] < 0:
                    rides[y] = rides[x] + 1
                    queue.append(y)
        return rides

    from_a = counts(a)
    to_b = counts(b)
    total = from_a[b]
    paint = []
    if total < 0:
        return paint
    for i in range(len(u)):
        x, y = u[i], v[i]  # viz: test
        if from_a[x] < 0:
            continue
        if from_a[x] + 1 + to_b[y] == total or from_a[y] + 1 + to_b[x] == total:
            paint.append(i + 1)
    return paint


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a, b = data[0], data[2], data[3]
    paint = ferries_to_paint(n, data[4::2], data[5::2], a, b)
    print(len(paint))
    if paint:
        print(*paint)


main()
