import sys


def jam_records(n, score, events):
    # events: tuples (1, l, r, v), (2, l, r) or (3, l, r). Return the list of answers.
    none = -10**18
    size = 1
    while size < n:
        size *= 2
    cur = [none] * (2 * size)
    cur[size:size + n] = score
    for x in range(size - 1, 0, -1):
        cur[x] = max(cur[2 * x], cur[2 * x + 1])
    best = cur[:]
    total = [0] * (2 * size)
    high = [0] * (2 * size)
    wiped = [False] * (2 * size)

    def apply(x, add, top, wipe):
        if wipe:
            best[x] = cur[x] + top
            high[x] = total[x] + top
            wiped[x] = True
        else:
            if cur[x] + top > best[x]:
                best[x] = cur[x] + top
            if total[x] + top > high[x]:
                high[x] = total[x] + top
        cur[x] += add
        total[x] += add

    def push(x):
        if wiped[x] or total[x] or high[x]:
            apply(2 * x, total[x], high[x], wiped[x])
            apply(2 * x + 1, total[x], high[x], wiped[x])
            total[x] = high[x] = 0
            wiped[x] = False

    def update(x, lo, hi, l, r, add, wipe):
        if l <= lo and hi <= r:
            apply(x, add, add if add > 0 else 0, wipe)
            return
        push(x)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * x, lo, mid, l, r, add, wipe)
        if r > mid:
            update(2 * x + 1, mid + 1, hi, l, r, add, wipe)
        cur[x] = max(cur[2 * x], cur[2 * x + 1])
        best[x] = max(best[2 * x], best[2 * x + 1])

    def ask(x, lo, hi, l, r):
        if l <= lo and hi <= r:
            return best[x]
        push(x)
        mid = (lo + hi) // 2
        if r <= mid:
            return ask(2 * x, lo, mid, l, r)
        if l > mid:
            return ask(2 * x + 1, mid + 1, hi, l, r)
        return max(ask(2 * x, lo, mid, l, r), ask(2 * x + 1, mid + 1, hi, l, r))

    out = []
    for event in events:
        kind, l, r = event[:3]  # viz: event
        if kind == 1:
            update(1, 1, size, l, r, event[3], False)
        elif kind == 2:
            update(1, 1, size, l, r, 0, True)
        else:
            out.append(ask(1, 1, size, l, r))
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, q = data[:3]
    score = [data[3 + i % k] for i in range(n)]
    at = 3 + k
    events = []
    for _ in range(q):
        size = 4 if data[at] == 1 else 3
        events.append(tuple(data[at:at + size]))
        at += size
    print("\n".join(map(str, jam_records(n, score, events))))


main()
