import sys


def main():
    data = sys.stdin.read().split()
    n, q, d = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:3 + n]]
    for k in range(q):
        l = int(data[3 + n + 2 * k]) - 1
        r = int(data[4 + n + 2 * k]) - 1
        best = 0
        for i in range(l, r + 1):
            low = high = h[i]
            j = i
            while j + 1 <= r and max(high, h[j + 1]) - min(low, h[j + 1]) <= d:
                j += 1
                low, high = min(low, h[j]), max(high, h[j])
            best = max(best, j - i + 1)
        print(best)


main()
