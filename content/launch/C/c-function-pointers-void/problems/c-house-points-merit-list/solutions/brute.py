import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    left = [(d[1 + 2 * i], d[2 + 2 * i]) for i in range(d[0])]
    while left:
        best = left[0]
        for s in left:
            if s[1] > best[1] or (s[1] == best[1] and s[0] < best[0]):
                best = s
        left.remove(best)
        print(best[0], best[1])


main()
