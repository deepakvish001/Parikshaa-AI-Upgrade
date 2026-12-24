import sys


def most_bricks(n, h, b):
    # Return the largest total of bricks with strictly rising heat.
    best = list(b)
    for i in range(n):
        for j in range(i):
            if h[j] < h[i] and best[j] + b[i] > best[i]:
                best[i] = best[j] + b[i]  # viz: add
    return max(best)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(most_bricks(n, data[1:n + 1], data[n + 1:]))


main()
