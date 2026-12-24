import sys


def best_load(n, W, weight, price):
    best = [0] * (W + 1)
    for i in range(n):
        w, p = weight[i], price[i]
        for room in range(W, w - 1, -1):
            if best[room - w] + p > best[room]:
                best[room] = best[room - w] + p
        top = best[W]  # viz: crate
    return best[W]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    print(best_load(n, W, data[2::2], data[3::2]))


main()
