import sys


def count_winning_moves(ring, sizes):
    # ring has '.' and '#'. Return the number of winning (first pot, length) moves.
    n = len(ring)
    g = [0] * (n + 1)
    def solve(length):
        seen = set()
        for s in sizes:
            for i in range(length - s + 1):
                seen.add(solve(i) ^ solve(length - s - i))
        value = 0
        while value in seen:
            value += 1
        return value

    for length in range(1, n + 1):
        g[length] = solve(length)
    if "#" not in ring:
        return n * sum(1 for s in sizes if g[n - s] == 0)
    cut = ring.index("#")
    runs = [len(part) for part in (ring[cut:] + ring[:cut]).split("#") if part]
    total = 0
    for length in runs:
        total ^= g[length]
    count = 0
    for length in runs:
        rest = total ^ g[length]
        for s in sizes:
            for i in range(length - s + 1):
                if g[i] ^ g[length - s - i] == rest:
                    count += 1
    return count


def main():
    data = sys.stdin.read().split()
    t = int(data[1])
    print(count_winning_moves(data[2 + t], [int(x) for x in data[2:2 + t]]))


main()
