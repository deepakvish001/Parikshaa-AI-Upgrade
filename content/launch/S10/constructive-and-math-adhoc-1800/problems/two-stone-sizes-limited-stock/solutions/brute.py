import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, a, b, p, s = d[:5]
    out = []
    for w in d[5:]:
        best = -1
        for x in range(-p, p + 1):
            rest = w - a * x
            if rest % b == 0 and abs(rest // b) <= s:
                stones = abs(x) + abs(rest // b)
                if best < 0 or stones < best:
                    best = stones
        out.append(best)
    print(*out)


main()
