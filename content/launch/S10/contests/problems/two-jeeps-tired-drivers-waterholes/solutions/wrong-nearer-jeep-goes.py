import sys


def least_driving(n, d, s, t, a):
    # a[0..n-1] are the waterholes in day order. Return the smallest total distance.
    jeeps = [s, t]
    last, streak, spent = -1, 0, 0
    for x in a:
        who = 0 if abs(x - jeeps[0]) <= abs(x - jeeps[1]) else 1
        if who == last and streak == d:
            who = 1 - who
        streak = streak + 1 if who == last else 1
        last = who
        spent += abs(x - jeeps[who])
        jeeps[who] = x
    return spent
    run = [0] * n
    for i in range(1, n):
        run[i] = run[i - 1] + abs(a[i] - a[i - 1])
    inf = 10 ** 18
    order = sorted(range(n), key=a.__getitem__)
    keys = [a[j] for j in order]
    place = [0] * n
    for rank, j in enumerate(order):
        place[j] = rank
    size = 1
    while size <= n:
        size *= 2
    under = [inf] * (2 * size)
    over = [inf] * (2 * size)

    def drop(tree, at):
        node = size + at
        tree[node] = inf
        node >>= 1
        while node:
            left, right = tree[2 * node], tree[2 * node + 1]
            if right < left:
                left = right
            if tree[node] == left:
                break
            tree[node] = left
            node >>= 1

    swap = [inf] * n
    for i in range(n - 1):
        old = i - d - 1
        if old >= 0:
            drop(under, place[old])
            drop(over, place[old])
        x = a[i + 1]
        node = size + bisect.bisect_right(keys, x)
        below, above = inf, over[node]
        while node > 1:
            if node & 1:
                if under[node - 1] < below:
                    below = under[node - 1]
            elif over[node + 1] < above:
                above = over[node + 1]
            node >>= 1
        best = min(below + x, above - x) + run[i]
        if i < d:
            first = min(abs(a[0] - s) + abs(x - t), abs(a[0] - t) + abs(x - s)) + run[i]
            best = min(best, first)
        swap[i] = best  # viz: swap
        base = best - run[i + 1]
        for tree, value in ((under, base - a[i]), (over, base + a[i])):
            node = size + place[i]
            while node and tree[node] > value:
                tree[node] = value
                node >>= 1
    total = inf
    if n <= d:
        total = min(abs(a[0] - s), abs(a[0] - t)) + run[n - 1]
    for j in range(max(0, n - 1 - d), n - 1):
        total = min(total, swap[j] + run[n - 1] - run[j + 1])
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, s, t = data[:4]
    print(least_driving(n, d, s, t, data[4:]))


import bisect

main()
