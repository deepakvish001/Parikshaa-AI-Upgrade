import sys


def least_minutes(t, k, c):
    n = len(t)
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        slow, low = 0, 10**12
        for j in range(i - 1, max(-1, i - k - 1), -1):
            if t[j] > slow:
                slow = t[j]
            if best[j] + slow < low:
                low = best[j] + slow
        best[i] = low + c  # viz: order
    return best[n]


def main():
    data = sys.stdin.read().split()
    k, c = int(data[1]), int(data[2])
    print(least_minutes([int(x) for x in data[3:]], k, c))


main()
