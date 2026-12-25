import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    cost = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:]
    runs = []
    for v in range(1, n + 1):
        run, at = [], v
        while at and len(run) < k:
            run.append(at)
            at = up[at]
        if len(run) == k:
            runs.append(sum(1 << (x - 1) for x in run))
    best = sum(cost)
    for chosen in range(1 << n):
        if all(chosen & run for run in runs):
            best = min(best, sum(cost[i + 1] for i in range(n) if chosen >> i & 1))
    print(best)


main()
