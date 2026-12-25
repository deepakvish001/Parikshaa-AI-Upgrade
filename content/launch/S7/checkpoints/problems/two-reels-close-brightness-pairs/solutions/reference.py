import sys


def best_match(d, a, b):
    m = len(b)
    row = [0] * (m + 1)
    for x in a:
        diag = 0
        last = 0
        for j, y in enumerate(b, 1):
            above = row[j]
            if above > last:
                last = above
            g = x - y if x > y else y - x
            if g <= d and diag + d + 1 - g > last:
                last = diag + d + 1 - g
            row[j] = last
            diag = above
        best = row[m]  # viz: frame
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    print(best_match(d, data[3:3 + n], data[3 + n:]))


main()
