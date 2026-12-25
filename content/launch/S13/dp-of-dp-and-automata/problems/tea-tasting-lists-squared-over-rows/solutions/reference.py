import sys


MOD = 1000000007


def pairs_of_lists(n, k):
    # the sums over all rows: f*f, f*last[c], last[c]*last[c], last[c]*last[e] with c != e
    move = [
        [4 * k, -4, 1, 0],
        [2 * k, 2 * k - 3, 0, -1],
        [k, 0, k - 1, 0],
        [0, 2 * (k - 1), 0, k - 2],
    ]
    sums = [1, 0, 0, 0]
    while n:
        if n & 1:
            fresh = []
            for row in move:
                fresh.append(sum(a * b for a, b in zip(row, sums)) % MOD)  # viz: row
            sums = fresh
        columns = list(zip(*move))
        move = [[sum(a * b for a, b in zip(row, col)) % MOD for col in columns] for row in move]
        n >>= 1
    return sums[0]


def main():
    n, k = map(int, sys.stdin.read().split())
    print(pairs_of_lists(n, k))


main()
