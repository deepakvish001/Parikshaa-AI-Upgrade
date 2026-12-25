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
    for _ in range(n):
        sums = [sum(a * b for a, b in zip(row, sums)) % MOD for row in move]
    return sums[0]


def main():
    n, k = map(int, sys.stdin.read().split())
    print(pairs_of_lists(n, k))


main()
