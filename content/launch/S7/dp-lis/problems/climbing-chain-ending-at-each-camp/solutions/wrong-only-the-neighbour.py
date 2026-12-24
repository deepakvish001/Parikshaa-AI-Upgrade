import sys


def climb_lengths(n, h):
    # Return a list: for each camp, the longest climb that ends there.
    best = [1] * n
    for i in range(n):
        for j in range(max(0, i - 1), i):
            if h[j] < h[i] and best[j] + 1 > best[i]:
                best[i] = best[j] + 1  # viz: grow
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:]]
    print(*climb_lengths(n, h))


main()
