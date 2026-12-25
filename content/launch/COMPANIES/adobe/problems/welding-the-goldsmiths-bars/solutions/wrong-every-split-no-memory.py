import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1 : 1 + int(data[0])]]
    n = len(a)

    def grades(l, r):
        if l == r:
            return {a[l]}
        got = set()
        for m in range(l, r):
            for x in grades(l, m):
                for y in grades(m + 1, r):
                    if abs(x - y) <= 1:
                        got.add(max(x, y) + 1)
        return got

    def fewest(l):
        if l == n:
            return 0
        return min(1 + fewest(r + 1) for r in range(l, n) if grades(l, r))

    print(fewest(0))


main()
