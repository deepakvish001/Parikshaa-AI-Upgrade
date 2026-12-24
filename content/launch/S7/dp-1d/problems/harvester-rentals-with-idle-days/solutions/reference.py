import sys


def best_profit(earn, L, g, c):
    n = len(earn)
    total = [0] * (n + 1)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        total[i] = total[i - 1] + earn[i - 1]
        best[i] = best[i - 1]
        if i >= L:
            job = total[i] - total[i - L] - c + best[max(0, i - L - g)]
            best[i] = max(best[i], job)  # viz: day
    return best[n]


def main():
    data = sys.stdin.read().split()
    L, g, c = int(data[1]), int(data[2]), int(data[3])
    print(best_profit([int(x) for x in data[4:]], L, g, c))


main()
