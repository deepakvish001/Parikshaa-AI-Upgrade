import sys


def left_undressed(n, p, c, changes):
    # changes[i] = (s, x, y): size s now has x actors and y costumes. Return one number per change.
    half = 1
    while half < n:
        half *= 2
    add = [0] * (2 * half)
    low = [0] * (2 * half)
    high = [0] * (2 * half)
    lost = [0] * (2 * half)
    edge = [0] * (2 * half)

    def leaf(i, people, stock):
        add[i] = people - stock
        high[i] = people
        lost[i] = people - stock if people > stock else 0
        edge[i] = stock - people if stock > people else 0

    def join(i):
        a, b = 2 * i, 2 * i + 1
        mid = add[a]
        if mid < low[a]:
            mid = low[a]
        if mid > high[a]:
            mid = high[a]
        limit = edge[b]
        start = mid if mid < limit else limit
        top = high[a] if high[a] < limit else limit
        lost[i] = lost[a] + lost[b] - start
        edge[i] = edge[a] + top - start
        shift, lo, hi = add[b], low[b], high[b]
        add[i] = add[a] + shift
        v = low[a] + shift
        low[i] = lo if v < lo else hi if v > hi else v
        v = high[a] + shift
        high[i] = lo if v < lo else hi if v > hi else v  # viz: join

    for i in range(n):
        leaf(half + i, p[i], c[i])
    for i in range(half - 1, 0, -1):
        join(i)
    answers = []
    for s, x, y in changes:
        i = half + s - 1
        leaf(i, x, y)
        i //= 2
        while i:
            join(i)
            i //= 2
        answers.append(lost[1])  # viz: root
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    p = data[2:2 + n]
    c = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    changes = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(q)]
    print(*left_undressed(n, p, c, changes), sep="\n")


main()
