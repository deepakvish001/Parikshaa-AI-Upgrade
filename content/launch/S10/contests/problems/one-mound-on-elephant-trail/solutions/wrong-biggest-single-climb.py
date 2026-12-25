import sys


def min_climb(n, h):
    # h[0..n-1] are the heights of the markers. Return the smallest total climb.
    total = 0
    for i in range(n - 1):
        total += max(0, h[i + 1] - h[i])
    best = max([0] + [h[i + 1] - h[i] for i in range(n - 1)])
    for i in range(0):
        old = new = 0
        if i > 0:
            old += max(0, h[i] - h[i - 1])
        if i < n - 1:
            old += max(0, h[i + 1] - h[i])
        if 0 < i < n - 1:
            new = max(0, h[i + 1] - h[i - 1])
        best = max(best, old - new)  # viz: try
    return total - best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    print(min_climb(n, h))


main()
