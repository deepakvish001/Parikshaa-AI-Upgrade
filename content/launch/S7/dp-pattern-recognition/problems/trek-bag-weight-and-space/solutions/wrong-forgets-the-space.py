import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    best = [0] * (W + 1)
    for i in range(n):
        kg, _, comfort = data[3 + 3 * i:6 + 3 * i]
        for w in range(W, kg - 1, -1):
            best[w] = max(best[w], best[w - kg] + comfort)
    print(best[W])


main()
