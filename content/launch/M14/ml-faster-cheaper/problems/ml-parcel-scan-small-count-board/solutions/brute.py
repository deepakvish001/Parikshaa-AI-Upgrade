import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, q, r, w, p = data[at:at + 5]
        at += 5
        parts = []
        for size in (n, n, q, r, r):
            parts.append(data[at:at + size])
            at += size
        ids, amounts, asked, a, b = parts
        board = [[0] * w for _ in range(r)]

        def reading(x):
            return min(board[j][(a[j] * x + b[j]) % p % w] for j in range(r))

        for x, amount in zip(ids, amounts):
            value = reading(x) + amount
            for j in range(r):
                column = (a[j] * x + b[j]) % p % w
                if board[j][column] < value:
                    board[j][column] = value
        worst = 0
        for x in set(ids):
            true = 0
            for i in range(n):
                if ids[i] == x:
                    true += amounts[i]
            worst = max(worst, reading(x) - true)
        print(*[reading(x) for x in asked])
        print("%.6f %d" % (math.e / w * sum(amounts), worst))


import math

main()
