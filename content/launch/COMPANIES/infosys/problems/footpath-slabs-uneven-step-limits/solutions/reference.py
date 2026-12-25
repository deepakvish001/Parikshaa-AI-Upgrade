import sys


def min_bricks(n, up, down, h):
    # h is a list of n heights. Return the number of bricks.
    b = h[:]
    for i in range(1, n):
        b[i] = max(b[i], b[i - 1] - down)  # viz: fwd
    for i in range(n - 2, -1, -1):
        b[i] = max(b[i], b[i + 1] - up)  # viz: bwd
    return sum(b) - sum(h)


def main():
    data = sys.stdin.read().split()
    n, up, down = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:]]
    print(min_bricks(n, up, down, h))


main()
