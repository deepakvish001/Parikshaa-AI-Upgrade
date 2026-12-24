import sys


def best_joy(n, B, cost, joy):
    none = -10**9
    best = [0] + [none] * B
    for i in range(n):
        c, j = cost[i], joy[i]
        for spent in range(B, c - 1, -1):
            if best[spent - c] + j > best[spent]:
                best[spent] = best[spent - c] + j
        now = best[B]  # viz: place
    return best[B] if best[B] >= 0 else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_joy(data[0], data[1], data[2::2], data[3::2]))


main()
