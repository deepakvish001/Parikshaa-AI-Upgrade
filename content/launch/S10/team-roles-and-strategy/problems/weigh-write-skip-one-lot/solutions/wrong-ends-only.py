import sys


def skip_one(a, b):
    # a[i], b[i]: weighing and writing minutes of lot i+1. Return (minute, dropped lot).
    n = len(a)
    value = [0] * n
    done = 0
    rest = sum(b)
    for k in range(n):
        done += a[k]
        value[k] = done + rest  # viz: split
        rest -= b[k]
    after = [-10**9] * (n + 1)
    for k in range(n - 1, -1, -1):
        after[k] = max(after[k + 1], value[k])
    before = -10**9
    total_a, total_b = sum(a), sum(b)
    best, lot = None, 0
    for j in range(n):
        end = 0 if n == 1 else max(total_a - a[j] + b[-2 if j == n - 1 else -1], a[1 if j == 0 else 0] + total_b - b[j])
        if best is None or end < best:
            best, lot = end, j + 1
        before = max(before, value[j])
    return best, lot


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*skip_one(data[1:n + 1], data[n + 1:]))


main()
