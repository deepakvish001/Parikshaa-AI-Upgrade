import sys


def happiest_seating(like, s):
    n = len(like)
    size = 1 << n
    score = [0] * size
    people = [0] * size
    for mask in range(1, size):
        low = (mask & -mask).bit_length() - 1
        rest = mask & (mask - 1)
        people[mask] = people[rest] + 1
        score[mask] = score[rest] + sum(like[low][j] for j in range(low + 1, n) if rest >> j & 1)
    best = [0] * size
    for mask in range(1, size):
        first = mask & -mask
        others = mask ^ first
        top = -10**9
        sub = others
        while True:
            table = sub | first
            if people[table] <= s:
                value = score[table] + best[mask ^ table]
                if value > top:
                    top = value
            if sub == 0:
                break
            sub = (sub - 1) & others
        best[mask] = top  # viz: set
    return best[-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    print(happiest_seating([data[2 + i * n:2 + (i + 1) * n] for i in range(n)], s))


main()
