import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, m = data[:3]
    hours = data[3:3 + n]
    bad = set()
    for i in range(m):
        x, y = data[3 + n + 2 * i] - 1, data[4 + n + 2 * i] - 1
        bad.add((x, y))
        bad.add((y, x))
    shifts = []
    for j in sorted(range(n), key=lambda i: -hours[i]):
        for s in shifts:
            if sum(hours[i] for i in s) + hours[j] <= limit and all((i, j) not in bad for i in s):
                s.append(j)
                break
        else:
            shifts.append([j])
    print(len(shifts))


main()
