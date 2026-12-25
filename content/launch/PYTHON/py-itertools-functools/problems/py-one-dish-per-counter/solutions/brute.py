import sys


def main():
    a = [int(x) for x in sys.stdin.read().split()]
    k, money = a[0], a[1]
    pos = 2
    plates = [(0, [])]
    for _ in range(k):
        d = a[pos]
        prices = a[pos + 1:pos + 1 + d]
        pos += d + 1
        plates = [(t + prices[j], p + [j + 1]) for t, p in plates for j in range(d)]
    good = [(-t, p) for t, p in plates if t <= money]
    if not good:
        print(0)
        return
    good.sort()
    print(len(good))
    print(-good[0][0])
    print(*good[0][1])


main()
