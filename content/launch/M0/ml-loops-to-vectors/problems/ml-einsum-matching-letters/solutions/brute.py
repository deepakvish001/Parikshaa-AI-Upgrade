import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(size):
        nonlocal at
        part = [float(v) for v in data[at:at + size]]
        at += size
        return part

    for _ in range(int(data[0])):
        n, k, r, c = [int(v) for v in take(4)]
        price, sold, packs = take(n), take(n), take(k)
        tables = [[take(c) for _ in range(r)] for _ in range(2)]
        total = 0.0
        for i in range(n):
            total += price[i] * sold[i]
        print("%.1f" % total)
        for p in price:
            print(" ".join("%.1f" % (p * q) for q in packs))
        stalls = []
        for a in range(r):
            money = 0.0
            for b in range(c):
                money += tables[0][a][b] * tables[1][a][b]
            stalls.append("%.1f" % money)
        print(" ".join(stalls))


main()
