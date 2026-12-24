import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    q = int(data[3 * n + 1])
    for token in data[3 * n + 2:3 * n + 2 + q]:
        x = int(token)
        lower = [v for v in val[1:] if v <= x]
        upper = [v for v in val[1:] if v >= x]
        print(max(lower) if lower else -1, min(upper) if upper else -1)


main()
