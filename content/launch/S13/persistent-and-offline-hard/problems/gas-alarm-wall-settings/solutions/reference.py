import sys


def least_cost(r, c, a, w):
    # a[i][j] and w[i][j] are the setting and the cost of an alarm. Return the least total cost.
    values = sorted({x for row in a for x in row})
    place = {x: k for k, x in enumerate(values)}
    rank = [[place[x] for x in row] for row in a]
    cost = 0
    # a job: the final settings of these cells lie in values[lo..hi]; cells are (level, first, end)
    jobs = [(0, len(values) - 1, [(i, 0, c) for i in range(r)])]
    while jobs:
        lo, hi, cells = jobs.pop()
        if lo == hi:
            x = values[lo]
            for i, first, end in cells:
                for old, one in zip(a[i][first:end], w[i][first:end]):
                    cost += one * abs(old - x)
            continue
        mid = (lo + hi) // 2
        picks = []
        below, start = [0], c + 1
        for i, first, end in reversed(cells):
            # below[k]: the best of the levels below when they cut at start + k or before
            base = below[first - start:] if first >= start else []
            base += below[-1:] * (end + 1 - first - len(base))
            row, one = rank[i], w[i]
            here, pick = [], []
            total, low, at = 0, base[0], first
            for j in range(first, end):
                t = total + base[j - first]
                if t < low:
                    low, at = t, j
                here.append(low)
                pick.append(at)
                total += one[j] if row[j] > mid else -one[j]
            t = total + base[-1]
            if t < low:
                low, at = t, end
            here.append(low)
            pick.append(at)
            picks.append(pick)
            below, start = here, first
        cut = c
        small, large = [], []
        for i, first, end in cells:
            cut = picks.pop()[min(cut, end) - first]  # viz: cut
            if cut > first:
                small.append((i, first, cut))
            if cut < end:
                large.append((i, cut, end))
        if large:
            jobs.append((mid + 1, hi, large))
        if small:
            jobs.append((lo, mid, small))
    return cost


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    r, c = data[:2]
    rows = [data[k:k + c] for k in range(2, 2 + 2 * r * c, c)]
    print(least_cost(r, c, rows[:r], rows[r:]))


main()
