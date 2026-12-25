import sys


def main():
    import sys
    d = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(d), next(d), next(d)
    race = [(next(d), next(d)) for _ in range(n)]
    jump = [next(d) for _ in range(m)]
    for _ in range(q):
        kind = next(d)
        better = same = 0
        if kind == 1:
            t, f = next(d), next(d)
            for x, y in race:
                if x < t or (x == t and y < f):
                    better += 1
                elif x == t and y == f:
                    same += 1
        else:
            w = next(d)
            for x in jump:
                if x > w:
                    better += 1
                elif x == w:
                    same += 1
        print(better, same)


main()
