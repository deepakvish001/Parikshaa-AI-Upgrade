import sys


def best(rows, i):
    if i >= len(rows):
        return 0
    pay, penalty, rest = rows[i]
    return max(pay + best(rows, i + rest + 1), best(rows, i + 1) - penalty)


data = list(map(int, sys.stdin.read().split()))
rows = [data[1 + 3 * i:4 + 3 * i] for i in range(data[0])]
print(best(rows, 0))
