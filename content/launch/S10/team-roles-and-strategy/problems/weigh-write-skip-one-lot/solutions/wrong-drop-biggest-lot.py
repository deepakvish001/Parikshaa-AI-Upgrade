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
    best, lot = None, 0
    for j in range(n):
        end = max(before - b[j], after[j + 1] - a[j], 0)
        if best is None or a[j] + b[j] > best:
            best, lot, answer = a[j] + b[j], j + 1, end
        before = max(before, value[j])
    return answer, lot


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*skip_one(data[1:n + 1], data[n + 1:]))


main()
