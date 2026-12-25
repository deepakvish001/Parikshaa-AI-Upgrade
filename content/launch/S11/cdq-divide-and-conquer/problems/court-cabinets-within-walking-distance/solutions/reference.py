import sys


def files_nearby(events):
    # events: (1, x, y, 0) puts a file, (2, x, y, d) asks. Return the answers in order.
    values = sorted({x - y for kind, x, y, d in events if kind == 1})
    top = len(values)
    keys, low, high, owner, sign = [], [], [], [], []

    def step(key, lo, hi, who, s):
        keys.append(key)
        low.append(lo)
        high.append(hi)
        owner.append(who)
        sign.append(s)

    asked = 0
    for kind, x, y, d in events:
        u, v = x + y, x - y
        if kind == 1:
            step(2 * u, bisect.bisect_right(values, v), 0, -1, 0)
        else:
            lo = bisect.bisect_left(values, v - d)
            hi = bisect.bisect_right(values, v + d)
            step(2 * (u - d - 1) + 1, lo, hi, asked, -1)
            step(2 * (u + d) + 1, lo, hi, asked, 1)
            asked += 1
    m = len(keys)
    res = [0] * asked
    tree = [0] * (top + 1)
    order = list(range(m))
    width = 1
    while width < m:
        for start in range(0, m - width, 2 * width):
            mid, end = start + width, min(start + 2 * width, m)
            left = order[start:mid]
            i = 0
            used = []
            for j in order[mid:end]:
                key = keys[j]
                if not key & 1:
                    continue
                while i < width and keys[left[i]] < key:
                    t = left[i]
                    i += 1
                    if keys[t] & 1:
                        continue
                    k = low[t]
                    used.append(k)
                    while k <= top:
                        tree[k] += 1
                        k += k & -k
                s = 0
                k = high[j]
                while k:
                    s += tree[k]
                    k &= k - 1
                k = low[j]
                while k:
                    s -= tree[k]
                    k &= k - 1
                res[owner[j]] += sign[j] * s  # viz: ask
            for k in used:
                while k <= top and tree[k]:
                    tree[k] = 0
                    k += k & -k
            order[start:end] = sorted(order[start:end], key=keys.__getitem__)
        width *= 2
    return res


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    events = []
    at = 1
    for _ in range(data[0]):
        if data[at] == 1:
            events.append((1, data[at + 1], data[at + 2], 0))
            at += 3
        else:
            events.append(tuple(data[at:at + 4]))
            at += 4
    print(*files_nearby(events), sep="\n")


import bisect

main()
