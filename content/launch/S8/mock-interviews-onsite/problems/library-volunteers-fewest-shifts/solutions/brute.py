import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, m = data[:3]
    hours = data[3:3 + n]
    bad = set()
    for i in range(m):
        x, y = data[3 + n + 2 * i] - 1, data[4 + n + 2 * i] - 1
        bad.add((x, y))
    best = [n]
    shifts = []

    def place(j):
        if j == n:
            best[0] = min(best[0], len(shifts))
            return
        for s in shifts:
            if sum(hours[i] for i in s) + hours[j] <= limit and all((i, j) not in bad for i in s):
                s.append(j)
                place(j + 1)
                s.pop()
        shifts.append([j])
        place(j + 1)
        shifts.pop()

    place(0)
    print(best[0])


main()
