import sys


def winning_moves(n, k, a):
    # a[i] is the number of wheelchairs on floor i. Return the number of winning first moves.
    x = 0
    for i in range(n):
        if (i // k) % 2 == 1:  # viz: floor
            x ^= a[i]
    if x == 0:
        return 0
    moves = 0
    for i in range(k, n):
        if (i // k) % 2 == 1:
            if (a[i] ^ x) < a[i]:
                moves += 1
        else:
            t = (a[i - k] ^ x) - a[i - k]
            if 1 <= t <= a[i] and i < k:
                moves += 1
    return moves


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    print(winning_moves(n, k, a))


main()
