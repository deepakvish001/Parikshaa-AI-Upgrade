import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    can = {0}
    for i in range(n):
        w, lo, hi = data[2 + 3 * i: 5 + 3 * i]
        new = set(can)
        for s in can:
            k = lo
            while k <= hi and s + k * w <= m:
                new.add(s + k * w)
                k += 1
        can = new
    print(len(can) - 1)


main()
