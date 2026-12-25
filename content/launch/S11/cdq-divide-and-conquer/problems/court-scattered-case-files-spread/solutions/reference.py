import sys


def spread_totals(cases, entries):
    # cases[i] is the case number at place i + 1; entries are lists [1, p, c] or [2, l, r].
    now = [0] + cases
    places = {}
    events = []
    answers = []
    for p in range(1, len(now)):
        group = places.setdefault(now[p], [])
        if group:
            events.append((0, group[-1], p, p - group[-1]))
        group.append(p)
    for kind, x, y in entries:
        if kind == 2:
            events.append((1, x, y, len(answers)))  # viz: ask
            answers.append(0)
            continue
        if now[x] == y:
            continue
        group = places[now[x]]
        i = bisect_left(group, x)
        u = group[i - 1] if i else 0
        v = group[i + 1] if i + 1 < len(group) else 0
        if u:
            events.append((0, u, x, u - x))
        if v:
            events.append((0, x, v, x - v))
        if u and v:
            events.append((0, u, v, v - u))
        del group[i]
        group = places.setdefault(y, [])
        i = bisect_left(group, x)
        u = group[i - 1] if i else 0
        v = group[i] if i < len(group) else 0
        if u and v:
            events.append((0, u, v, u - v))
        if u:
            events.append((0, u, x, x - u))
        if v:
            events.append((0, x, v, v - x))
        group.insert(i, x)
        now[x] = y  # viz: change
    size = len(now)
    tree = [0] * size
    # One order by left end for everything: larger first, and a gap before a question of the same left end.
    buckets = [[] for _ in range(size)]
    later = [[] for _ in range(size)]
    for i, event in enumerate(events):
        (later if event[0] else buckets)[event[1]].append(i)
    order = []
    for x in range(size - 1, 0, -1):
        order += buckets[x]
        order += later[x]

    def solve(lo, hi, ids):
        if hi - lo <= 48:
            seen = []
            for event in events[lo:hi]:
                if event[0]:
                    _, l, r, at = event
                    total = 0
                    for _, u, v, w in seen:
                        if u >= l and v <= r:
                            total += w
                    answers[at] += total
                else:
                    seen.append(event)
            return
        mid = (lo + hi) // 2
        left = []
        right = []
        put = []
        for i in ids:
            event = events[i]
            if i < mid:
                left.append(i)
                if not event[0]:
                    x = event[2]
                    w = event[3]
                    put.append(x)
                    while x < size:
                        tree[x] += w
                        x += x & -x
            else:
                right.append(i)
                if event[0]:
                    r = event[2]
                    total = 0
                    while r:
                        total += tree[r]
                        r &= r - 1
                    answers[event[3]] += total
        for x in put:
            while x < size:
                tree[x] = 0
                x += x & -x
        solve(lo, mid, left)
        solve(mid, hi, right)

    solve(0, len(events), order)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    entries = [data[i:i + 3] for i in range(n + 2, n + 2 + 3 * q, 3)]
    for total in spread_totals(data[2:n + 2], entries):
        print(total)


from bisect import bisect_left

main()
