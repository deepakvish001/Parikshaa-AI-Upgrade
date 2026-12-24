import sys


def longest_shared(k, a, b):
    m = len(b)
    best = [[0] * (m + 1)]
    run = [0] * (m + 1)
    for i, c in enumerate(a, 1):
        row = [0] * (m + 1)
        new_run = [0] * (m + 1)
        for j in range(1, m + 1):
            top = best[i - 1][j]
            if row[j - 1] > top:
                top = row[j - 1]
            if c == b[j - 1]:
                r = run[j - 1] + 1
                new_run[j] = r
                for size in range(k, min(r, 2 * k - 1) + 1):
                    value = best[i - size][j - size] + size
                    if value > top:
                        top = value
            row[j] = top
        best.append(row)
        run = new_run  # viz: letter
    return best[-1][m]


def main():
    data = sys.stdin.read().split()
    print(longest_shared(int(data[0]), data[1], data[2]))


main()
