import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    towers = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]

    def crossings(skip):
        a = c = -10**18
        b = d = 10**18
        for i, (x, y, r) in enumerate(towers):
            if i != skip:
                a = max(a, x + y - r)
                b = min(b, x + y + r)
                c = max(c, x - y - r)
                d = min(d, x - y + r)
        if a > b or c > d:
            return 0
        eu = b // 2 - (a - 1) // 2
        ev = d // 2 - (c - 1) // 2
        return eu * ev + (b - a + 1 - eu) * (d - c + 1 - ev)

    everyone = crossings(-1)
    print(everyone + sum(crossings(i) - everyone for i in range(n)))


main()
