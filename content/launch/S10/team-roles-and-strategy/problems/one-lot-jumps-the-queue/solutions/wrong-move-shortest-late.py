import sys


def jump_queue(d, c):
    # d[i], c[i]: scale minutes and cut-off of lot i+1. Return (on-time count, moved lot or 0).
    n = len(d)
    top = 10001
    tree = [0] * (top + 1)
    spare = []
    clock = 0
    for i in range(n):
        clock += d[i]
        spare.append(c[i] - clock)
    later = sum(1 for x in spare if x >= 0)
    best, lot = later, 0
    late = [(d[i], i) for i in range(n) if spare[i] < 0 and d[i] <= c[i]]
    allowed = {min(late)[1]} if late else set()
    earlier = 0
    for j in range(n):
        if spare[j] >= 0:
            later -= 1
        # earlier lots with spare time below d[j] become late
        at, below = d[j], 0
        while at > 0:
            below += tree[at]
            at &= at - 1
        fits = earlier - below  # viz: ahead
        got = later + fits + (1 if d[j] <= c[j] else 0)  # viz: total
        if got > best and j in allowed:
            best, lot = got, j + 1
        if spare[j] >= 0:
            earlier += 1
            at = min(spare[j], top - 1) + 1
            while at <= top:
                tree[at] += 1
                at += at & -at
    return best, lot


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*jump_queue(data[1:n + 1], data[n + 1:]))


main()
