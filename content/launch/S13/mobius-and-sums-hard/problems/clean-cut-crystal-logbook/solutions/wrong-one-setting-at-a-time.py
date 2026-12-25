import sys


def main():
    n = int(sys.stdin.readline())
    known = {}

    def is_clean(i):
        d = 2
        while d * d <= i:
            if i % (d * d) == 0:
                return False
            d += 1
        return True

    def logs(m):
        if m in known:
            return known[m]
        found = 1
        for i in range(2, m + 1):
            if is_clean(i):
                found += logs(m // i)
        known[m] = found % 1000000007
        return known[m]

    print(logs(n))


main()
