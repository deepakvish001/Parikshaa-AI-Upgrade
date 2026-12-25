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
        for k in range(1, min(a[i], b[i]) + 1):
            if total ^ g ^ ((a[i] - k) % (b[i] + 1)) == 0:
                count += 1
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(winning_moves(data[1:1 + n], data[1 + n:]))


main()
