import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    joy = data[1:]
    best = 0
    for mask in range(1 << n):
        lit = [i for i in range(n) if mask >> i & 1]
        ok = True
        for x in lit:
            for y in lit:
                if x < y and min(y - x, n - (y - x)) < 3:
                    ok = False
        if ok:
            best = max(best, sum(joy[i] for i in lit))
    print(best)


main()
