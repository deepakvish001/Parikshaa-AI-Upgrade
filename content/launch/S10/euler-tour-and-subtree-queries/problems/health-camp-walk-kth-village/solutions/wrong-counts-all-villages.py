import sys


def camp_stops(n, parent, events):
    # events are (1, v) or (2, k). Return the answers of the type 2 events.
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    order, stack = [], [1]
    while stack:
        v = stack.pop()
        order.append(v)
        stack.extend(reversed(kids[v]))
    tin = [0] * (n + 1)
    size = [1] * (n + 1)
    for i, v in enumerate(order):
        tin[v] = i
    for v in reversed(order[1:]):
        size[parent[v]] += size[v]
    base = 1
    while base < n:
        base *= 2
    low = [n + 40005] * (2 * base)
    count = [0] * (2 * base)
    extra = [0] * (2 * base)
    low[base : base + n] = [0] * n
    count[base : base + n] = [1] * n

    def pull(i):
        a, b = low[2 * i], low[2 * i + 1]
        if a < b:
            low[i], count[i] = a + extra[i], count[2 * i]
        elif b < a:
            low[i], count[i] = b + extra[i], count[2 * i + 1]
        else:
            low[i], count[i] = a + extra[i], count[2 * i] + count[2 * i + 1]

    for i in range(base - 1, 0, -1):
        pull(i)

    def cover(left, right, delta):
        first, last = left + base, right + base - 1
        a, b = first, last + 1
        while a < b:
            if a & 1:
                low[a] += delta
                extra[a] += delta
                a += 1
            if b & 1:
                b -= 1
                low[b] += delta
                extra[b] += delta
            a >>= 1
            b >>= 1
        for i in (first, last):
            i >>= 1
            while i:
                pull(i)
                i >>= 1

    closed = [False] * (n + 1)
    answers = []
    for kind, x in events:
        if kind == 1:
            closed[x] = not closed[x]
            cover(tin[x], tin[x] + size[x], 1 if closed[x] else -1)  # viz: road
        else:
            if x > n:
                answers.append(-1)
                continue
            i, want, k = 1, 0, x
            while i < base:
                want -= extra[i]
                i *= 2
                if low[i] != want:
                    i += 1
                elif count[i] < k:
                    k -= count[i]
                    i += 1
            answers.append(order[min(i - base, n - 1)])  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    events = [(int(data[i]), int(data[i + 1])) for i in range(n + 1, n + 1 + 2 * q, 2)]
    print("\n".join(map(str, camp_stops(n, parent, events))))


main()
