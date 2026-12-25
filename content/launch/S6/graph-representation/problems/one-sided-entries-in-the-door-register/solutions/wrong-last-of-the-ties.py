import sys


def register_check(n, rows):
    # rows[i][j] is '1' when room i+1 lists room j+1. Return (doubtful pairs, room).
    times = [0] * (n + 1)
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if rows[i][j] != rows[j][i]:
                total += 1
                times[i + 1] += 1
                times[j + 1] += 1  # viz: bad
    if total == 0:
        return 0, 0
    return total, n - times[::-1].index(max(times))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*register_check(n, data[1:]))


main()
