import sys


def main():
    a = [int(x) for x in sys.stdin.read().split()]
    n, start, cap = a[0], a[1], a[2]
    moves = a[3:]
    levels, best = [], []
    now, top = start, start
    levels.append(now)
    best.append(top)
    for d in moves:
        now += d
        if now > cap:
            now = cap
        if now < 0:
            now = 0
        if now > top:
            top = now
        levels.append(now)
        best.append(top)
    print(*levels)
    print(*best)


main()
