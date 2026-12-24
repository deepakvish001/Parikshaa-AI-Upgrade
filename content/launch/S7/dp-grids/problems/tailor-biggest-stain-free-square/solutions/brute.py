import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cloth = data[2:]
    best = 0
    for r in range(n):
        for c in range(m):
            for k in range(1, min(n - r, m - c) + 1):
                if all(cloth[i][j] == "." for i in range(r, r + k) for j in range(c, c + k)):
                    best = max(best, k)
    print(best)


main()
