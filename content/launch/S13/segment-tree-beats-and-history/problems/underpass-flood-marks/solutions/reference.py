import sys


def flood_marks(gaps, events):
    # gaps: string of n digits. events: tuples (1, l, r, v) or (2, l, r). Return the answers.
    n = len(gaps)
    size = 1
    while size < n:
        size *= 2
    low = -10 ** 18
    # water minus mark, never above 0: the largest value of a block, the second largest, how many have the largest
    top = [low] * (2 * size)
    second = [low] * (2 * size)
    many = [0] * (2 * size)
    marks = [0] * (2 * size)
    # waiting additions: to the largest group, to the others, and new marks of the largest group
    big = [0] * (2 * size)
    rest = [0] * (2 * size)
    fresh = [0] * (2 * size)

    def pull(x):
        a, b = 2 * x, 2 * x + 1
        marks[x] = marks[a] + marks[b]
        p, q = top[a], top[b]
        if p == q:
            top[x] = p
            many[x] = many[a] + many[b]
            second[x] = second[a] if second[a] > second[b] else second[b]
        elif p > q:
            top[x] = p
            many[x] = many[a]
            second[x] = second[a] if second[a] > q else q
        else:
            top[x] = q
            many[x] = many[b]
            second[x] = second[b] if second[b] > p else p

    def apply(x, g, o, e):
        top[x] += g
        second[x] += o
        marks[x] += e * many[x]
        big[x] += g
        rest[x] += o
        fresh[x] += e

    def push(x):
        g, o, e = big[x], rest[x], fresh[x]
        if g or o or e:
            a, b = 2 * x, 2 * x + 1
            p, q = top[a], top[b]
            for child, value, other in ((a, p, q), (b, q, p)):
                second[child] += o
                rest[child] += o
                if value >= other:      # this half has the largest value
                    top[child] = value + g
                    big[child] += g
                    if e:
                        marks[child] += e * many[child]
                        fresh[child] += e
                else:
                    top[child] = value + o
                    big[child] += o
            big[x] = rest[x] = fresh[x] = 0

    def change(x, lo, hi, l, r, v):
        if l <= lo and hi <= r:
            if top[x] + v <= 0:
                apply(x, v, v, 0)
                return
            if second[x] + v < 0:
                apply(x, -top[x], v, 1)
                return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            change(2 * x, lo, mid, l, r, v)
        if r > mid:
            change(2 * x + 1, mid + 1, hi, l, r, v)
        pull(x)

    def ask(x, lo, hi, l, r):
        if l <= lo and hi <= r:
            return marks[x]
        push(x)
        mid = (lo + hi) // 2
        answer = 0
        if l <= mid:
            answer = ask(2 * x, lo, mid, l, r)
        if r > mid:
            answer += ask(2 * x + 1, mid + 1, hi, l, r)
        return answer

    for i in range(n):
        top[size + i] = -int(gaps[i])
        many[size + i] = 1
    for x in range(size - 1, 0, -1):
        pull(x)
    out = []
    for event in events:
        l, r = event[1], event[2]  # viz: event
        if event[0] == 1:
            change(1, 1, size, l, r, event[3])
        else:
            out.append(ask(1, 1, size, l, r))
    return out


def main():
    data = sys.stdin.read().split()
    q, gaps = int(data[1]), data[2]
    at = 3
    events = []
    for _ in range(q):
        size = 4 if data[at] == "1" else 3
        events.append(tuple(map(int, data[at:at + size])))
        at += size
    print("\n".join(map(str, flood_marks(gaps, events))))


main()
