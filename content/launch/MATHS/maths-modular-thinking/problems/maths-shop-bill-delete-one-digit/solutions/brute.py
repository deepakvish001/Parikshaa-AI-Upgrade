import sys


def main():
    s, k = sys.stdin.read().split()
    k = int(k)
    best = None
    for i in range(len(s)):
        r = 0
        for c in s[:i] + s[i + 1:]:
            r = (r * 10 + int(c)) % k
        if best is None or (r, i + 1) < best:
            best = (r, i + 1)
    print(best[0], best[1])


main()
