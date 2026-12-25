import sys


def count_picks(k, vats):
    # vats are masks below 2^k. Return the number of well shaded groups mod 1000000007.
    mod = 1000000007
    table = {}
    for v in vats:
        more = dict(table)
        for (a, b), w in table.items():
            key = (a | v, b & v)
            more[key] = (more.get(key, 0) + w) % mod
        more[v, v] = (more.get((v, v), 0) + 1) % mod
        table = more
    return table.get(((1 << k) - 1, 0), 0)
    worth = [0]
    for _ in vats:
        worth.append((2 * worth[-1] + 1) % mod)
    count = [0] * (1 << k)
    for v in vats:
        count[v] += 1

    def solve(counts):
        if len(counts) == 1:
            return worth[counts[0]]  # viz: leaf
        half = len(counts) // 2
        low = counts[:half]
        high = counts[half:]
        free = solve(list(map(int.__add__, low, high)))
        return free - solve(low) - solve(high)

    return solve(count) % mod


def main():
    data = sys.stdin.read().split()
    print(count_picks(int(data[0]), [int(x) for x in data[2:]]))


main()
