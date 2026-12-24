import sys


def best_earning(n, L, need, pay):
    best = [0] * (L + 1)
    for i in range(n):
        w, p = need[i], pay[i]
        for x in range(L, w - 1, -1):
            if best[x - w] + p > best[x]:
                best[x] = best[x - w] + p
        top = best[L]  # viz: design
    return best[L]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    print(best_earning(n, L, data[2::2], data[3::2]))


main()
