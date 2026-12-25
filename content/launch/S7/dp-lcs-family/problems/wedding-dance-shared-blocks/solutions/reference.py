import sys


def block_steps(a, b, k):
    n, m = len(a), len(b)
    best = [[0] * (m + 1) for _ in range(n + 1)]
    run = [0] * (m + 1)
    end = [0] * (m + 1)
    for i in range(1, n + 1):
        new_run = [0] * (m + 1)
        new_end = [0] * (m + 1)
        for j in range(1, m + 1):
            top = best[i - 1][j] if best[i - 1][j] > best[i][j - 1] else best[i][j - 1]
            if a[i - 1] == b[j - 1]:
                size = run[j - 1] + 1
                new_run[j] = size
                if size >= k:
                    value = best[i - k][j - k] + k
                    if size > k and end[j - 1] + 1 > value:
                        value = end[j - 1] + 1
                    new_end[j] = value  # viz: block
                    if value > top:
                        top = value
            best[i][j] = top
        run, end = new_run, new_end
    return best[n][m]


def main():
    data = sys.stdin.read().split()
    print(block_steps(data[1], data[2], int(data[0])))


main()
