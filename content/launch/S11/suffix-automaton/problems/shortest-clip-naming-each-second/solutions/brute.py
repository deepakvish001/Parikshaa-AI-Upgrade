import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    best = [n] * n
    for a in range(n):
        for b in range(a, n):
            piece = s[a:b + 1]
            places = 0
            for p in range(n - len(piece) + 1):
                if s[p:p + len(piece)] == piece:
                    places += 1
            if places == 1:
                for i in range(a, b + 1):
                    best[i] = min(best[i], b - a + 1)
    print(*best)


main()
