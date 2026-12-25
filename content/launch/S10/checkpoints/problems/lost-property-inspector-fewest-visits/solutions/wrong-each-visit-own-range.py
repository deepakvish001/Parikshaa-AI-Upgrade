import sys


def plan_visits(a, b):
    # Item i is there from day a[i] to day b[i]. Return (fewest visit days, number of such sets).
    mod = 1000000007
    late, last = [], 0
    for t, s in sorted(zip(b, a)):
        if s > last:
            late.append(t)
            last = t
    early, first = [], 10**9
    for s, t in sorted(zip(a, b), reverse=True):
        if t < first:
            early.append(s)
            first = s
    ways = 1
    for s, t in zip(reversed(early), late):
        ways = ways * (t - s + 1) % mod
    return len(late), ways
    end = max(b) + 1
    start = [0] * (end + 1)
    for s, t in zip(a, b):
        start[t] = max(start[t], s)
    fewest = [0] * (end + 1)
    total = [0] * (end + 2)
    total[1] = 1
    low, stop = 0, 0
    for y in range(1, end + 1):
        low = max(low, start[y - 1])
        least = fewest[low]
        while stop < y and fewest[stop] <= least:
            stop += 1
        fewest[y] = least + 1
        ways = (total[stop] - total[low]) % mod  # viz: day
        total[y + 1] = (total[y] + ways) % mod
    return fewest[end] - 1, ways


def main():
    data = sys.stdin.read().split()
    a = [int(v) for v in data[1::2]]
    b = [int(v) for v in data[2::2]]
    print(*plan_visits(a, b))


main()
