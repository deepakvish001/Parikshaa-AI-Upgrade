import sys


def count_rows(n, K, h):
    # h: list of panel heights. Return the number of good orders modulo 998244353.
    M = 998244353
    top = sum(h)
    ways = {0: [1] + [0] * top}
    for i, x in enumerate(sorted(h, reverse=True)):
        fresh = {}
        for j, row in ways.items():
            moves = [(j + 1, j + 1, 0)]
            if j >= 1:
                moves.append((j, 2 * j, x))
            if j >= 2:
                moves.append((j - 1, j - 1, 2 * x))
            for blocks, times, add in moves:
                if blocks > n - i:
                    continue
                part = [0] * min(add, top + 1) + [v * times for v in row[: max(0, top + 1 - add)]]
                old = fresh.get(blocks)
                fresh[blocks] = part if old is None else [a + b for a, b in zip(old, part)]  # viz: put
        ways = {j: [v % M for v in row] for j, row in fresh.items()}
    return sum(ways[1][K:]) % M


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[:2]
    print(count_rows(n, K, data[2:]))


main()
