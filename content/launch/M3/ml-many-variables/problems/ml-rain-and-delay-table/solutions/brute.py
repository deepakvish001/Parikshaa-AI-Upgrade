import sys


def share(days, inside, wanted):
    group = part = 0
    for i, j, times in days:
        if inside(i, j):
            group += times
            if wanted(i, j):
                part += times
    return part / group if group else 0.0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        r, c = data[at], data[at + 1]
        at += 2
        days = []
        for i in range(r):
            for j in range(c):
                days.append((i, j, data[at]))
                at += 1
        every = lambda i, j: True
        out = []
        for a in range(r):
            out.append([share(days, every, lambda i, j: i == a and j == b) for b in range(c)])
        out.append([share(days, every, lambda i, j: i == a) for a in range(r)])
        out.append([share(days, every, lambda i, j: j == b) for b in range(c)])
        for a in range(r):
            out.append([share(days, lambda i, j: i == a, lambda i, j: j == b) for b in range(c)])
        for row in out:
            print(" ".join("%.6f" % v for v in row))


main()
