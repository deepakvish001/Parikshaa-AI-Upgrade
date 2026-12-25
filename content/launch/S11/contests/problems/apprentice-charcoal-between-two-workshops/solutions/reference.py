import sys


def good_trips(n, h, lanes):
    # lanes holds (a, b, c). Return the number of good ordered pairs.
    near = [[] for _ in range(n + 1)]
    for a, b, c in lanes:
        near[a].append((b, c))
        near[b].append((a, c))
    gone = [False] * (n + 1)
    size = [0] * (n + 1)
    count = 0
    todo = [1]
    while todo:
        start = todo.pop()
        order = [(start, 0)]
        for v, parent in order:
            for u, c in near[v]:
                if u != parent and not gone[u]:
                    order.append((u, v))
        total = len(order)
        for v, parent in order:
            size[v] = 1
        for v, parent in reversed(order):
            if parent:
                size[parent] += size[v]
        for v, parent in order:
            if size[v] * 2 >= total:
                centre = v
        gone[centre] = True
        every_low = [0]
        firsts = []
        for child, weight in near[centre]:
            if gone[child]:
                continue
            todo.append(child)
            # (workshop, parent, sum from the centre, lowest sum, highest sum)
            branch = [(child, centre, weight, min(0, weight), max(0, weight))]
            for v, parent, s, low, high in branch:
                for u, c in near[v]:
                    if u != parent and not gone[u]:
                        t = s + c
                        branch.append((u, v, t, t if t < low else low, t if t > high else high))
            lows = sorted([x[3] for x in branch])
            every_low += lows
            mine = []
            for v, parent, s, low, high in branch:
                if h + s - high >= 0:
                    mine.append(-h - s)
            for need in mine:
                count -= len(lows) - bisect_left(lows, need)
            firsts += mine
        every_low.sort()
        inside = len(every_low)
        for need in firsts:
            count += inside - bisect_left(every_low, need)
        # the centre itself as the start, without the trip to itself
        count += inside - bisect_left(every_low, -h) - 1  # viz: centre
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1]
    lanes = [tuple(data[i:i + 3]) for i in range(2, len(data), 3)]
    print(good_trips(n, h, lanes))


from bisect import bisect_left

main()
