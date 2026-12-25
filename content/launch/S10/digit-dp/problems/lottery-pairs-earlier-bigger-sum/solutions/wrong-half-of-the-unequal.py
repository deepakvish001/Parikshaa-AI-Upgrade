import sys


MOD = 1000000007


def count_upsets(n):
    # n is the number N as a string. Return the count modulo MOD.
    off = 9 * len(n)
    size = 2 * off + 1
    # state: (y is still equal to N, x < y already); value: ways by (weight x - weight y) + off
    start = [0] * size
    start[off] = 1
    ways = {(1, 0): start}
    for ch in n:
        top = int(ch)
        nxt = {}
        for (tight, less), cur in ways.items():  # viz: state
            moves = {}
            for dy in range(top + 1 if tight else 10):
                for dx in range(10 if less else dy + 1):
                    key = (tight and dy == top, 1 if less or dx < dy else 0, dx - dy)
                    moves[key] = moves.get(key, 0) + 1
            for (nt, nl, k), weight in moves.items():
                target = nxt.setdefault((int(nt), nl), [0] * size)
                a, b = max(0, k), min(size, size + k)
                target[a:b] = [(t + weight * c) % MOD for t, c in zip(target[a:b], cur[a - k:b - k])]
        ways = nxt
    return sum(sum(row) - row[off] for (tight, less), row in ways.items() if less) * pow(2, -1, MOD) % MOD


def main():
    print(count_upsets(sys.stdin.read().strip()))


main()
