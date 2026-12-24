import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, total = data[0], data[1] + data[2]
    best = [0] * (total + 1)
    for w, j in zip(data[3::2], data[4::2]):
        if w <= max(data[1], data[2]):
            for t in range(total, w - 1, -1):
                best[t] = max(best[t], best[t - w] + j)
    print(best[total])


main()
