import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    best = {0: 0}
    for i in range(data[0]):
        a, p, b, s, lo, hi, h = data[1 + 7 * i:8 + 7 * i]
        bought = {}
        for stock, money in best.items():
            for x in range(a + 1):
                value = money - x * p
                if value > bought.get(stock + x, -10**30):
                    bought[stock + x] = value
        best = {}
        for stock, money in bought.items():
            for y in range(min(b, stock) + 1):
                left = stock - y
                if lo <= left <= hi:
                    value = money + y * s - left * h
                    if value > best.get(left, -10**30):
                        best[left] = value
        if not best:
            print("IMPOSSIBLE")
            return
    print(max(best.values()))


main()
