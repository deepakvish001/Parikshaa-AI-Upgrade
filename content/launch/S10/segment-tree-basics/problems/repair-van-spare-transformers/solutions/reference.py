import sys


def van_visits(load, events):
    # events: (1, i, y) or (2, l, r, x, k). Return a (count, total) pair for every type 2.
    n = len(load)
    size = 1
    while size < n:
        size *= 2
    top = [-1] * (2 * size)
    top[size:size + n] = load
    for v in range(size - 1, 0, -1):
        top[v] = max(top[2 * v], top[2 * v + 1])

    def put(i, value):
        v = size + i
        top[v] = value
        while v > 1:
            v //= 2
            top[v] = max(top[2 * v], top[2 * v + 1])

    def first_above(start, x):
        v = size + start
        while top[v] <= x:
            while v % 2 == 1:
                v //= 2
            if v == 0:
                return n
            v += 1
        while v < size:
            v *= 2
            if top[v] <= x:
                v += 1
        return v - size

    answers = []
    for e in events:
        if e[0] == 1:
            put(e[1] - 1, e[2])
            continue
        _, l, r, x, k = e
        at, count, total = l - 1, 0, 0
        while count < k and at < r:
            at = first_above(at, x)
            if at >= r:
                break
            count += 1
            total += top[size + at]
            put(at, 0)  # viz: swap
            at += 1
        answers.append((count, total))  # viz: trip
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    load = d[2:2 + n]
    events = []
    p = 2 + n
    for _ in range(q):
        step = 3 if d[p] == 1 else 5
        events.append(tuple(d[p:p + step]))
        p += step
    for count, total in van_visits(load, events):
        print(count, total)


main()
