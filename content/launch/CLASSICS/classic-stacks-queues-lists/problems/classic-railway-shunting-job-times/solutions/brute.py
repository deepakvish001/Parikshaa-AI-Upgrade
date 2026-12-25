import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    runs, open_runs = [], []
    for k in range(m):
        job, kind, t = int(data[2 + 3 * k]), data[3 + 3 * k], int(data[4 + 3 * k])
        if kind == "start":
            open_runs.append((job, t))
        else:
            job, begin = open_runs.pop()
            runs.append((begin, t + 1, job))
    total = [0] * n
    for a, b, job in runs:
        inside = [(c, d) for c, d, _ in runs if a <= c and d <= b and (c, d) != (a, b)]
        inside.sort()
        covered, reach = 0, a
        for c, d in inside:
            if c >= reach:
                covered += d - c
                reach = d
        total[job] += b - a - covered
    print(*total)


main()
