import sys


def best_earning(a, b):
    row = [0] * (len(b) + 1)
    for i in range(len(a) + 1):
        for j in range(len(b) + 1):
            best = 0
            if i > 0:
                best = row[j] + (i + j - 1) * a[i - 1]
            if j > 0:
                best = max(best, row[j - 1] + (i + j - 1) * b[j - 1])
            row[j] = best  # viz: cell
    return row[len(b)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_earning(data[2:2 + n], data[2 + n:]))


main()
