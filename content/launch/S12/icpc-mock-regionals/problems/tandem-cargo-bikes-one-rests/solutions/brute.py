import sys


def pairings(people):
    if not people:
        yield []
        return
    first = people[0]
    for i in range(1, len(people)):
        rest = people[1:i] + people[i + 1:]
        for tail in pairings(rest):
            yield [first + people[i]] + tail


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    best = None
    for r in range(n):
        others = a[:r] + a[r + 1:]
        if n <= 9:
            gap = min(max(p) - min(p) for p in pairings(others))
        else:
            others.sort()
            p = [others[i] + others[-1 - i] for i in range(len(others) // 2)]
            gap = max(p) - min(p)
        if best is None or (gap, a[r]) < best:
            best = (gap, a[r])
    print(*best)


main()
