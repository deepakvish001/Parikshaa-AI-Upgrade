import sys


def serving_list(n, p, d):
    # p and d are 0-based. Return the list of order numbers (from 1), or [] if there is none.
    FAR = 1 << 40   # slack of an order that is packed already
    NONE = n + 1
    queue = sorted(range(n), key=lambda i: d[i])
    size = 1
    while size < n + 1:
        size *= 2
    # The slack of place x is the sum of step[0..x] minus the time of now.
    step = [0] * (2 * size)
    low = [0] * (2 * size)   # the smallest sum of a first part of the block
    first = [[NONE] * (2 * size) for _ in range(4)]  # smallest waiting number, by packing time
    place = [0] * n
    before = 0
    for x, i in enumerate(queue):
        place[i] = x
        step[size + x] = low[size + x] = d[i] - before - p[i]
        before = d[i]
        first[p[i]][size + x] = i + 1
    for x in range(size - 1, 0, -1):
        a = 2 * x
        step[x] = step[a] + step[a + 1]
        low[x] = min(low[a], step[a] + low[a + 1])
        for t in (1, 2, 3):
            first[t][x] = min(first[t][a], first[t][a + 1])
    worst = total = 0
    for i in queue:
        total += p[i]
        worst = max(worst, total - d[i])
    if worst > 0:
        return []
    order = []
    now = 0
    for _ in range(n):
        best = NONE
        for t in (1, 2, 3):
            small = first[t]
            if small[1] >= best:
                continue
            need = now + t
            x, done = 1, 0
            if low[1] >= need:
                best = small[1]
                continue
            while x < size:
                x *= 2
                if done + low[x] >= need:  # the whole left half has enough slack
                    done += step[x]
                    if small[x] < best:
                        best = small[x]
                    x += 1
            if small[x] < best:
                best = small[x]
        i = best - 1
        now += p[i]
        order.append(best)  # viz: pack
        x = size + place[i]
        small = first[p[i]]
        small[x] = NONE
        y = x // 2
        while y:
            small[y] = min(small[2 * y], small[2 * y + 1])
            y //= 2
        for y, more in ((x, p[i] + FAR), (x + 1, -FAR)):
            step[y] += more
            low[y] += more
            y //= 2
            while y:
                a = 2 * y
                step[y] = step[a] + step[a + 1]
                u, w = low[a], step[a] + low[a + 1]
                low[y] = u if u < w else w
                y //= 2
    return order


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    order = serving_list(data[0], data[1::2], data[2::2])
    print(*(order or [-1]))


main()
