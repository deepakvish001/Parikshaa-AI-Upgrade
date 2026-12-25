import sys


def least_fine(n, k, fine):
    # Return the smallest total fine.
    order = sorted(fine)
    total = [0] * (n + 1)
    for i, value in enumerate(order):
        total[i + 1] = total[i] + value
    best = [j * total[j] for j in range(n + 1)]
    for used in range(2, k + 1):
        now = [0] * (n + 1)
        for j in range(n + 1):
            now[j] = min(best[i] + (j - i) * (total[j] - total[i]) for i in range(j + 1))
        best = now
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(least_fine(n, k, data[2:]))


main()
