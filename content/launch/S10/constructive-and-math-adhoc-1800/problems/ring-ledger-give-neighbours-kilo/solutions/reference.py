import sys


def fewest_moves(n, a, b):
    if sum(a) != sum(b):
        return -1
    steps = []
    run = 0
    for i in range(n):
        run += b[i] - a[i]
        steps.append(run)
    if sum(steps) % n != 0:
        return -1
    first = -(sum(steps) // n)
    picks = []
    x = 0
    for i in range(n):
        picks.append(x)  # viz: pick
        x += first + steps[i]
    return sum(picks) - n * min(picks)


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(fewest_moves(n, d[1:n + 1], d[n + 1:]))


main()
