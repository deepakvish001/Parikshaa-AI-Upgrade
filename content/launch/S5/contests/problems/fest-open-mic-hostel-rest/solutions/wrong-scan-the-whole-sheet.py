import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    t = [int(x) for x in data[2::2]]
    h = [int(x) for x in data[3::2]]
    start = [None] * n
    ready_at = {}
    waiting = list(range(n))
    minute = 0
    while waiting:
        chosen = None
        for i in waiting:
            if t[i] <= minute and ready_at.get(h[i], 0) <= minute:
                chosen = i
                break
        if chosen is None:
            minute = min(max(t[i], ready_at.get(h[i], 0)) for i in waiting)
            continue
        start[chosen] = minute
        ready_at[h[chosen]] = minute + k + 1
        waiting.remove(chosen)
        minute += 1
    print(*start)


main()
