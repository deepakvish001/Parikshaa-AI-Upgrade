import sys


def main():
    w, k, lo, hi = map(int, sys.stdin.read().split())
    for g in range(hi, 0, -1):
        if w % g == 0 and (lo + g - 1) // g <= hi // g and k * ((lo + g - 1) // g) <= w // g <= k * (hi // g):
            share, extra = divmod(w // g, k)
            print(g)
            print(*[g * (share + (i < extra)) for i in range(k)])
            return
    print(-1)


main()
