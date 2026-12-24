import sys


def most_bricks(n, h, b):
    # Return the largest total of bricks with strictly rising heat.
    best = [(1, x) for x in b]
    for i in range(n):
        for j in range(i):
            if h[j] < h[i]:
                best[i] = max(best[i], (best[j][0] + 1, best[j][1] + b[i]))
    return max(best)[1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(most_bricks(n, data[1:n + 1], data[n + 1:]))


main()
