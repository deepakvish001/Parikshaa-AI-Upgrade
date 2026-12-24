import sys


def best_use(W, T, w, v):
    free = [0] * (W + 1)
    tied = [0] * (W + 1)
    for x, val in zip(w, v):
        if x <= W:
            tied[x:] = [a if a > b + val else b + val for a, b in zip(tied[x:], tied)]
        if x <= T:
            tied = [a if a > b + val else b + val for a, b in zip(tied, free)]
        if x <= W:
            free[x:] = [a if a > b + val else b + val for a, b in zip(free[x:], free)]
        best = max(free[W], tied[W])  # viz: thing
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W, T = data[:3]
    print(best_use(W, T, data[3::2], data[4::2]))


main()
