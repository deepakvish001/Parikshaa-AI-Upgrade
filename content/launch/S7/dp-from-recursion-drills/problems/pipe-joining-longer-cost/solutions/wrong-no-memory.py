import sys


def go(row):
    if len(row) == 1:
        return 0
    return min(
        max(row[i], row[i + 1]) + go(row[:i] + [row[i] + row[i + 1]] + row[i + 2:])
        for i in range(len(row) - 1)
    )


data = list(map(int, sys.stdin.read().split()))
print(go(data[1:]))
