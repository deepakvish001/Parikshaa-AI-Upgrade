import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, low, high = data[0], data[1], data[2]
    cost = [0] + data[3:] + [0]
    far = (10**18, 0)
    best = [far] * (n + 1)
    best[0] = (0, 0)
    for i in range(low, n + 1):
        found = far
        for j in range(max(0, i - high), i - low + 1):
            if best[j] < found:
                found = best[j]
        if found != far:
            best[i] = (found[0] + cost[i], found[1] + 1)
    if best[n] == far:
        print(-1)
    else:
        print(best[n][0], best[n][1])


main()
