import sys


def cheapest_stretch(s, t, cost):
    m = len(t)
    where = {}
    for j in range(m, 0, -1):
        where.setdefault(t[j - 1], []).append(j)
    start = [-1] * (m + 1)
    before = [0]
    for x in cost:
        before.append(before[-1] + x)
    best, first = -1, 0
    short = len(s) + 1
    for i, c in enumerate(s):
        start[0] = i
        for j in where.get(c, ()):
            start[j] = start[j - 1]
        if c == t[-1] and start[m] >= 0:
            rent = before[i + 1] - before[start[m]]
            if i - start[m] < short:
                short = i - start[m]
                best, first = rent, start[m] + 1
        latest = start[m]  # viz: stall
    return best, first


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    print(*cheapest_stretch(s, t, [int(x) for x in data[2:]]))


main()
