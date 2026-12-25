import sys


def closable_days(n, windows):
    # windows[i] = (l, r) of a crystal. Return M and a string of n characters '0' and '1'.
    from heapq import heappush, heappop
    opens = [[] for _ in range(n + 2)]
    for i, (l, r) in enumerate(windows):
        opens[l].append(i)
    grows = [-1] * (n + 1)       # the crystal of each day, -1 for an empty day
    ready = []
    for day in range(1, n + 1):
        for i in opens[day]:
            heappush(ready, (windows[i][1], i))
        while ready and ready[0][0] < day:
            heappop(ready)
        if ready:
            grows[day] = heappop(ready)[1]  # viz: grow
    busy = sorted((windows[grows[d]][0], d) for d in range(1, n + 1) if grows[d] >= 0)
    size = 1
    while size < len(busy):
        size *= 2
    last = [0] * (2 * size)      # largest r in the block, 0 once a crystal is taken out
    for j, (l, d) in enumerate(busy):
        last[size + j] = windows[grows[d]][1]
    for v in range(size - 1, 0, -1):
        last[v] = max(last[2 * v], last[2 * v + 1])
    harmless = [0] * (n + 1)
    stack = []
    for d in range(1, n + 1):
        if grows[d] < 0:
            harmless[d] = 1
            stack.append(d)
    while stack:
        f = stack.pop()
        while last[1] >= f:
            v = 1
            while v < size:
                v *= 2
                if last[v] < f:
                    v += 1
            l, d = busy[v - size]
            if l > f:
                break
            harmless[d] = 1  # viz: mark
            stack.append(d)
            last[v] = 0
            v >>= 1
            while v:
                last[v] = max(last[2 * v], last[2 * v + 1])
                v >>= 1
    return len(busy), "".join(map(str, harmless[1:]))


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n = data[0]
    most, days = closable_days(n, list(zip(data[2::2], data[3::2])))
    print(most)
    print(days)


main()
