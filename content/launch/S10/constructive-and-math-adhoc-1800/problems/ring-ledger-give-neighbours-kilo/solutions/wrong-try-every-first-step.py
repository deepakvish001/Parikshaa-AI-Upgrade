import sys


def fewest_moves(n, a, b):
    if sum(a) != sum(b):
        return -1
    steps = []
    run = 0
    for i in range(n):
        run += b[i] - a[i]
        steps.append(run)
    first = None
    for c in range(-200000, 200001):
        x = 0
        for i in range(n):
            x += c + steps[i]
        if x == 0:
            first = c
            break
    if first is None:
        return -1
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
