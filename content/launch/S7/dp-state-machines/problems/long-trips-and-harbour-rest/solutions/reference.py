import sys


def best_haul(n, m, r, catch):
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + catch[i]
    best = [0] * (n + 1)
    start = -10**18
    for i in range(1, n + 1):
        best[i] = best[i - 1]
        j = i - m
        if j >= 0:
            start = max(start, best[max(0, j - r)] - pre[j])
            best[i] = max(best[i], start + pre[i])  # viz: end
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_haul(data[0], data[1], data[2], data[3:]))


main()
