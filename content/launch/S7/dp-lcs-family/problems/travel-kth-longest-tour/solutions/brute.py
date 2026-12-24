import sys


def main():
    a, b, k = sys.stdin.read().split()
    k = int(k)
    n, m = len(a), len(b)
    sets = [[{""}] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            found = sets[i + 1][j] | sets[i][j + 1]
            if a[i] == b[j]:
                found = found | {a[i] + t for t in sets[i + 1][j + 1]}
            longest = max(map(len, found))
            sets[i][j] = {t for t in found if len(t) == longest}
    tours = sorted(sets[0][0])
    if tours == [""] or k > len(tours):
        print(-1)
    else:
        print(tours[k - 1])


main()
