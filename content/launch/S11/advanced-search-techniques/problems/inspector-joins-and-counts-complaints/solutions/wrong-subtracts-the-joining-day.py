import sys


def reach_days(n, events, inspectors):
    # events[d] = (x, y, w); inspectors[j] = (l, r, s, need). Return the days (or -1).
    m, q = len(events), len(inspectors)
    one, two = [0] * (n + 2), [0] * (n + 2)

    def add(x, y, w):
        for pos, u, v in ((x, w, w * (x - 1)), (y + 1, -w, -w * y)):
            while pos <= n:
                one[pos] += u
                two[pos] += v
                pos += pos & -pos

    def upto(i):
        u = v = 0
        pos = i
        while pos:
            u += one[pos]
            v += two[pos]
            pos &= pos - 1
        return u * i - v

    joins = [[] for _ in range(m + 1)]
    for j, (l, r, s, need) in enumerate(inspectors):
        joins[s].append(j)
    target = [0] * q
    for day, (x, y, w) in enumerate(events, 1):
        add(x, y, w)
        for j in joins[day]:
            l, r, s, need = inspectors[j]
            target[j] = need + upto(r) - upto(l - 1)
    lo = [s for l, r, s, need in inspectors]
    hi = [m + 1] * q
    while True:
        ask = [[] for _ in range(m + 1)]
        active = False
        for j in range(q):
            if lo[j] < hi[j]:
                ask[(lo[j] + hi[j]) // 2].append(j)
                active = True
        if not active:
            break
        one[:] = [0] * (n + 2)
        two[:] = [0] * (n + 2)
        for day, (x, y, w) in enumerate(events, 1):
            add(x, y, w)
            for j in ask[day]:
                l, r = inspectors[j][0], inspectors[j][1]
                if upto(r) - upto(l - 1) >= target[j]:  # viz: test
                    hi[j] = day
                else:
                    lo[j] = day + 1
    return [d if d <= m else -1 for d in lo]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, q = d[0], d[1], d[2]
    events = [tuple(d[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    base = 3 + 3 * m
    inspectors = [tuple(d[base + 4 * j:base + 4 * j + 4]) for j in range(q)]
    print("\n".join(map(str, reach_days(n, events, inspectors))))


main()
