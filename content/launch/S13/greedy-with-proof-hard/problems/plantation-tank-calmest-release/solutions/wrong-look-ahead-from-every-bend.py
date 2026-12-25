import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, C, a = data[0], data[1], data[2:]
    low, high, total = [0], [0], 0
    for x in a:
        total += x
        low.append(max(0, total - C))
        high.append(total)
    low[n] = total
    at, y, damage = 0, 0, 0
    while at < n:
        lo, hi = at + 1, at + 1  # days with the steepest need and the flattest cap
        day, to = at + 1, None
        while day <= n:
            if (low[day] - y) * (lo - at) >= (low[lo] - y) * (day - at):
                lo = day
            if (high[day] - y) * (hi - at) <= (high[hi] - y) * (day - at):
                hi = day
            if (low[lo] - y) * (hi - at) > (high[hi] - y) * (lo - at):
                to = (hi, high[hi]) if lo > hi else (lo, low[lo])
                break
            day += 1
        if to is None:
            to = (n, total)
        small, extra = divmod(to[1] - y, to[0] - at)
        damage += (to[0] - at - extra) * small * small + extra * (small + 1) ** 2
        at, y = to
    print(damage)


main()
