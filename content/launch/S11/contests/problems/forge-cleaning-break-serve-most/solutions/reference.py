import sys


def best_break(n, T, d, l, r, p):
    # Customer i has window l[i]..r[i] and needs p[i] minutes. Return (served, t).
    last = T - d
    begins = []
    ends = []
    for i in range(n):
        lo = max(0, r[i] - p[i] - d + 1)
        hi = min(last, l[i] + p[i] - 1)
        if lo <= hi:
            begins.append(lo)
            ends.append(hi + 1)
    begins.sort()
    ends.sort()
    lost = n + 1
    when = 0
    opened = closed = 0
    for t in [0] + ends:
        if t > last:
            break
        while opened < len(begins) and begins[opened] <= t:
            opened += 1
        while closed < len(ends) and ends[closed] <= t:
            closed += 1
        if opened - closed < lost:  # viz: check
            lost = opened - closed
            when = t
    return n - lost, when


def main():
    data = sys.stdin.read().split()
    n, T, d = int(data[0]), int(data[1]), int(data[2])
    l = [int(x) for x in data[3::3]]
    r = [int(x) for x in data[4::3]]
    p = [int(x) for x in data[5::3]]
    print(*best_break(n, T, d, l, r, p))


main()
