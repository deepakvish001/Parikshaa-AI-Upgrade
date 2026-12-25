import sys


def letter_counts(fines, events):
    # events: (1, l, r, c), (2, i, f) or (3, l, r). Return the answers of the events of type 3.
    n = len(fines)
    high = [0] * (4 * n)
    second = [-1] * (4 * n)
    ties = [1] * (4 * n)
    letters = [0] * (4 * n)
    wait = [0] * (4 * n)

    def pull(v):
        a, b = 2 * v, 2 * v + 1
        letters[v] = letters[a] + letters[b]
        if high[a] == high[b]:
            high[v], ties[v] = high[a], ties[a] + ties[b]
            second[v] = max(second[a], second[b])
            return
        if high[a] < high[b]:
            a, b = b, a
        high[v], ties[v] = high[a], ties[a]
        second[v] = max(second[a], high[b])

    def cap(v, c, k):
        high[v] = c
        letters[v] += k * ties[v]
        wait[v] += k

    def push(v):
        a, b = 2 * v, 2 * v + 1
        old = max(high[a], high[b])
        for child in (a, b):
            if high[child] == old:
                cap(child, high[v], wait[v])
            else:
                letters[child] += wait[v] * ties[child]
                wait[child] += wait[v]
        wait[v] = 0

    def build(v, lo, hi):
        if lo == hi:
            high[v] = fines[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * v, lo, mid)
        build(2 * v + 1, mid + 1, hi)
        pull(v)

    def amnesty(v, lo, hi, l, r, c):
        if r < lo or hi < l or high[v] <= c:
            return
        if l <= lo and hi <= r and second[v] < c:
            cap(v, c, 1)  # viz: cap
            return
        push(v)
        mid = (lo + hi) // 2
        amnesty(2 * v, lo, mid, l, r, c)
        amnesty(2 * v + 1, mid + 1, hi, l, r, c)
        pull(v)

    def renew(v, lo, hi, i, f):
        if lo == hi:
            high[v] = f  # viz: renew
            return
        push(v)
        mid = (lo + hi) // 2
        if i <= mid:
            renew(2 * v, lo, mid, i, f)
        else:
            renew(2 * v + 1, mid + 1, hi, i, f)
        pull(v)

    def total(v, lo, hi, l, r):
        if r < lo or hi < l:
            return 0
        if l <= lo and hi <= r:
            return letters[v]
        push(v)
        mid = (lo + hi) // 2
        return total(2 * v, lo, mid, l, r) + total(2 * v + 1, mid + 1, hi, l, r)

    build(1, 1, n)
    replies = []
    for e in events:
        if e[0] == 1:
            amnesty(1, 1, n, e[1], e[2], e[3])
        elif e[0] == 2:
            renew(1, 1, n, e[1], e[2])
        else:
            replies.append(total(1, 1, n, e[1], e[2]))  # viz: ask
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    fines = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        t = next(data)
        if t == 1:
            events.append((t, next(data), next(data), next(data)))
        else:
            events.append((t, next(data), next(data)))
    print("\n".join(map(str, letter_counts(fines, events))))


main()
