import sys


def least_loss(n, engines, s, road):
    # s[1..n] are the strengths, road[i] < i is joined to i for i = 2..n. Return the least loss.
    from operator import add
    width = range(engines + 1)

    def join(x, y):
        return [min(map(add, x, y[k::-1])) for k in width]

    kids = [[] for _ in range(n + 1)]
    for i in sorted(range(2, n + 1), key=s.__getitem__):
        kids[road[i]].append(i)
    first = [None] * (n + 1)   # the fort falls while the fort above stands
    either = [None] * (n + 1)  # the better of the two orders
    s[0] = 0
    after = None
    for v in range(n, 0, -1):
        above = s[road[v]]
        zero = [0] * (engines + 1)
        right = [zero]
        for c in reversed(kids[v]):
            right.append(join(right[-1], first[c]))
        right.reverse()
        left = zero
        after = list(right[0])
        while_up = [x + above for x in after]
        for i, c in enumerate(kids[v], 1):
            left = zero
            for x in kids[v][:i]:
                left = join(left, either[x])
            t = s[c]
            both = join(left, right[i])
            after = list(map(min, after, [x + t for x in both]))
            t = max(t, above)
            while_up = list(map(min, while_up, [x + t for x in both]))
        free = [10**18] + left[:-1]
        after = list(map(min, free, [x + s[v] for x in after]))
        while_up = list(map(min, free, [x + s[v] for x in while_up]))
        first[v], either[v] = while_up, list(map(min, after, while_up))  # viz: fort
    return after[engines]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, engines = data[0], data[1]
    s = [0] + data[2:2 + n]
    road = [0, 0] + data[2 + n:]
    print(least_loss(n, engines, s, road))


main()
