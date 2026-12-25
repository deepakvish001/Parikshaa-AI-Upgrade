import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seats = [int(x) for x in data[1:n + 1]]
    total = sum(seats)
    best = [n] * n
    for mask in range(1, 1 << n):
        members = [i for i in range(n) if mask >> i & 1]
        if 2 * sum(seats[i] for i in members) > total:
            for i in members:
                best[i] = min(best[i], len(members))
    print(*best)


main()
