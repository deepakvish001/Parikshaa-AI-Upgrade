import sys


def max_runs(runs, rest):
    n = len(runs)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        best[i] = best[i + 1]
        after = i + rest[i] + 1
        # thinks the whole rest must fit inside the match
        if after <= n:
            best[i] = max(best[i], runs[i] + best[after])
    return best[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(max_runs(data[1:n + 1], data[n + 1:]))


main()
