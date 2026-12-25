import sys


MOD = 1000000007


def count_films(m, length, shared):
    free = [((1 << m) - 1) ^ (1 << c) for c in range(m)]
    for u, v in shared:
        free[u - 1] &= ~(1 << (v - 1))
        free[v - 1] &= ~(1 << (u - 1))
    moves = []
    for banned in range(1 << m):
        moves.append([(banned | (1 << c) - 1) & free[c] for c in range(m) if not banned >> c & 1])
    dp = {0: 1}
    for _ in range(length):
        new = {}
        for banned, ways in dp.items():
            for after in moves[banned]:
                new[after] = (new.get(after, 0) + ways) % MOD  # viz: add
        dp = new
    return sum(dp.values()) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    shared = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(data[2])]
    print(count_films(data[0], data[1], shared))


main()
