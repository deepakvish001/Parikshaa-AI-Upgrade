import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    h.sort()   # viz: sorted
    # after sorting, the best team is k students in a row: h[i] is the shortest, h[i + k - 1] the tallest
    best = h[k - 1] - h[0]
    for i in range(n - k + 1):
        diff = h[i + k - 1] - h[i]
        best = min(best, diff)   # viz: window
    print(best)


main()
