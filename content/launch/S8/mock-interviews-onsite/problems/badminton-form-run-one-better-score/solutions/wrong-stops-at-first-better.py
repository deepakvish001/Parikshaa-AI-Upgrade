import sys


def form_runs(points):
    # Return the form run of every match.
    n = len(points)
    run = [i + 1 for i in range(n)]
    none, one = [], []
    for j in range(n - 1, -1, -1):
        value = points[j]
        while none and points[none[-1]] < value:
            i = none.pop()
            run[i] = i - j
        none.append(j)  # viz: match
    return run


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*form_runs(data[1:]))


main()
