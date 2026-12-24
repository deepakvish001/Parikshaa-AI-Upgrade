import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    days = []
    for d in data[2:2 + n]:
        for g in data[2 + n:]:
            days.append(d + g)
    best = []
    for x in days:
        c = 0
        for y in days:
            if x == y:
                c += 1
        best.append((-c, x))
    c, x = min(best)
    print(x, -c)


main()
