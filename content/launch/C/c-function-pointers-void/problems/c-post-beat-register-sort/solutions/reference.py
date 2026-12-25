import sys


def main():
    d = sys.stdin.read().split()
    n, m, q = int(d[0]), int(d[1]), int(d[2])
    par = [(d[3 + 2 * i].lower(), -int(d[4 + 2 * i]), i + 1) for i in range(n)]
    par.sort()
    print(*[x[2] for x in par])
    p = 3 + 2 * n
    beat = sorted(d[p:p + m], key=str.lower)
    print(*beat)
    info = {}
    for town, _, pid in par:
        if town not in info:
            info[town] = [0, pid]
        info[town][0] += 1
    where = {b.lower(): i for i, b in enumerate(beat)}
    for t in d[p + m:p + m + q]:
        k = t.lower()
        if k not in where:
            print(-1)
        else:
            c, first = info.get(k, (0, 0))
            print(where[k] + 1, c, first)


main()
