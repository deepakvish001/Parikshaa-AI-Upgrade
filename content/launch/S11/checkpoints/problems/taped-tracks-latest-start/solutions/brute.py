import sys


def main():
    import itertools
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    up = [0, 0] + data[1::3]
    w = [0, 0] + data[2::3]
    d = [0, 0] + data[3::3]
    best = -1
    for order in itertools.permutations(range(2, n + 1)):
        path = [1]
        minute = 0
        slack = None
        ok = True
        for v in order:
            while path and path[-1] != up[v]:
                minute += w[path.pop()]
            if not path:
                ok = False
                break
            minute += w[v]
            path.append(v)
            if slack is None or d[v] - minute < slack:
                slack = d[v] - minute
        if ok and slack > best:
            best = slack
    print(best)


main()
