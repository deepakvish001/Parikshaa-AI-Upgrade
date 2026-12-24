import sys


def main():
    data = sys.stdin.read().split()
    n, d, L = int(data[0]), int(data[1]), int(data[2])
    size = [int(x) for x in data[3:]]
    huge = 10**18
    best = [0] + [huge] * n
    for night in range(min(d, n)):
        new = best[:]
        for i in range(1, n + 1):
            total = 0
            for j in range(i - 1, max(-1, i - L - 1), -1):
                total += size[j]
                new[i] = min(new[i], max(best[j], total))
        best = new
    print(best[n] if best[n] < huge else -1)


main()
