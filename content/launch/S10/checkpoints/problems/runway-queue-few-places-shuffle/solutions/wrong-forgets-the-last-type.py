import sys


def last_takeoff(a, b, sep, ready, kind):
    # sep is a c x c list, ready and kind are lists in queue order; kind values are 1..c.
    n, c = len(ready), len(sep)
    gap = [list(row) for row in sep]
    states = {((1 << b) - 1, c): 0}
    for turn in range(n):
        low = turn - b
        nxt = {}
        for (mask, last), time in states.items():
            if low >= 0 and not mask & 1:
                choices = (0,)
            else:
                choices = range(a + b + 1)
            for t in choices:
                i = low + t
                if mask >> t & 1 or i >= n:
                    continue
                y = kind[i] - 1
                at = ready[i]
                if last < c and time + gap[last][y] > at:
                    at = time + gap[last][y]
                key = ((mask | 1 << t) >> 1, y)
                if at < nxt.get(key, 1 << 60):
                    nxt[key] = at
        best = {}
        for (mask, last), time in nxt.items():
            if mask not in best or time < best[mask][1]:
                best[mask] = (last, time)
        states = {(mask, last): time for mask, (last, time) in best.items()}
    return min(states.values())


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, c, a, b = data[:4]
    sep = [data[4 + c * x:4 + c * x + c] for x in range(c)]
    rest = data[4 + c * c:]
    print(last_takeoff(a, b, sep, rest[0::2], rest[1::2]))


main()
