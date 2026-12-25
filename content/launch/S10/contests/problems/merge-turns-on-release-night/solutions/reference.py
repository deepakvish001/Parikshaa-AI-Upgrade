import sys


def winning_moves(a, b):
    # a[i] commits and cap b[i] for each branch. Return the number of winning first moves.
    total = 0
    for x, y in zip(a, b):
        total ^= x % (y + 1)
    if total == 0:
        return 0
    count = 0
    for i in range(len(a)):
        g = a[i] % (b[i] + 1)
        t = g ^ total  # viz: branch
        if t < g or (t <= b[i] and a[i] > b[i]):
            count += 1
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(winning_moves(data[1:1 + n], data[1 + n:]))


main()
