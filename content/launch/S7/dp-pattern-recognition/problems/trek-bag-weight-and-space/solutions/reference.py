import sys


def best_comfort(gear, W, V):
    best = [[0] * (V + 1) for _ in range(W + 1)]
    for kg, litres, comfort in gear:
        for w in range(W, kg - 1, -1):
            row, less = best[w], best[w - kg]
            for v in range(V, litres - 1, -1):
                if less[v - litres] + comfort > row[v]:
                    row[v] = less[v - litres] + comfort
        top = best[W][V]  # viz: piece
    return best[W][V]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W, V = data[0], data[1], data[2]
    print(best_comfort([tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(n)], W, V))


main()
