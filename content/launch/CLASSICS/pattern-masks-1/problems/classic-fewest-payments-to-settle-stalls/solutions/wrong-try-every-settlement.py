import sys


data = [int(t) for t in sys.stdin.read().split()]
balance = [0] * (data[0] + 1)
for i in range(2, 2 + 3 * data[1], 3):
    a, b, x = data[i : i + 3]
    balance[a] += x
    balance[b] -= x
values = [v for v in balance if v != 0]


def settle(i):
    while i < len(values) and values[i] == 0:
        i += 1
    if i == len(values):
        return 0
    best = 100
    for j in range(i + 1, len(values)):
        if values[i] * values[j] < 0:
            values[j] += values[i]
            best = min(best, 1 + settle(i + 1))
            values[j] -= values[i]
    return best


print(settle(0))
