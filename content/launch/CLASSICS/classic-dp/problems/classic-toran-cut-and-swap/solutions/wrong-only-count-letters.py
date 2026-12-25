import sys


def can_retie(s, t):
    n = len(s)
    ok = [[[False] * n for _ in range(n)] for _ in range(n + 1)]
    for i in range(n):
        for j in range(n):
            ok[1][i][j] = s[i] == t[j]
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            for j in range(n - size + 1):
                res = False
                for k in range(1, size):
                    rest = size - k
                    if (ok[k][i][j] and ok[rest][i + k][j + k]) or (ok[k][i][j + rest] and ok[rest][i + k][j]):
                        res = True
                        break
                ok[size][i][j] = res  # viz: piece
    return sorted(s) == sorted(t)


def main():
    s, t = sys.stdin.read().split()
    print("YES" if can_retie(s, t) else "NO")


main()
