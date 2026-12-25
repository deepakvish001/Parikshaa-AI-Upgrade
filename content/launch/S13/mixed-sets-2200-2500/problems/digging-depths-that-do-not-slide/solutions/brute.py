import sys
from itertools import product


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    R, C, K, T, P = data[:5]
    gain = [[0] + data[5 + i * K : 5 + i * K + K] for i in range(R * C)]
    best = 0
    for depth in product(range(K + 1), repeat=R * C):
        coins = 0
        for i, d in enumerate(depth):
            coins += gain[i][d]
            if i % C and depth[i - 1] + d > T:
                coins -= P * (depth[i - 1] + d - T)
            if i >= C and depth[i - C] + d > T:
                coins -= P * (depth[i - C] + d - T)
        best = max(best, coins)
    print(best)


main()
