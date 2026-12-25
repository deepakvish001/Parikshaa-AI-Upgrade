import sys


def rate_cuts(n, H, fee, rate):
    # Return a list with the smallest cut of each tractor, or -1.
    fees, rates, starts = [], [], []
    for i in sorted(range(n), key=lambda i: (-rate[i], fee[i])):
        f, r = fee[i], rate[i]
        if rates and rates[-1] == r:
            continue
        cross = 1
        while rates:
            gap, fall = f - fees[-1], rates[-1] - r
            cross = (gap + fall - 1) // fall if gap > 0 else 1
            if cross > starts[-1]:
                break
            fees.pop()
            rates.pop()
            starts.pop()
            cross = 1
        if cross <= H:
            fees.append(f)
            rates.append(r)
            starts.append(cross)
    size = len(fees)
    cuts = []
    for i in range(n):
        mine = fee[i]
        at = bisect_left(fees, mine)
        h = starts[at] if at < size else H
        k = at if at < size else size - 1
        best = (fees[k] + rates[k] * h - mine) // h
        if at > 0:
            h = starts[at] - 1 if at < size else H
            best = max(best, (fees[at - 1] + rates[at - 1] * h - mine) // h)
        cut = max(0, rate[i] - best)
        cuts.append(cut if cut <= rate[i] else -1)  # viz: cut
    return cuts


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, top = d[0], d[1]
    print(*rate_cuts(n, top, d[2::2], d[3::2]))


from bisect import bisect_left

main()
