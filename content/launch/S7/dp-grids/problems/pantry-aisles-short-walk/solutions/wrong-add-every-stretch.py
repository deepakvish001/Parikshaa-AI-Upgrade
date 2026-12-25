import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    g = [data[3 + i * m: 3 + (i + 1) * m] for i in range(n)]
    best = {0: 0}
    for j in range(m):
        new = {}
        for leave in range(n):
            for enter in best:
                if abs(leave - enter) <= k:
                    total = best[enter]
                    for r in range(min(enter, leave), max(enter, leave) + 1):
                        total += g[r][j]
                    if leave not in new or total > new[leave]:
                        new[leave] = total
        best = new
    print(best[n - 1])


main()
