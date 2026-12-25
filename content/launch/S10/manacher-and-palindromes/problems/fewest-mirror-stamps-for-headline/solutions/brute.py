import sys


def main():
    s = sys.stdin.readline().strip()
    w = int(sys.stdin.readline())
    n = len(s)
    blocks = [(a, b) for a in range(n) for b in range(a + 1, min(n, a + w) + 1) if s[a:b] == s[a:b][::-1]]
    best = [0] + [n + 1] * n
    for x in range(1, n + 1):
        for a, b in blocks:
            if a < x <= b:
                best[x] = min(best[x], best[a] + 1)
    print(best[n])


main()
