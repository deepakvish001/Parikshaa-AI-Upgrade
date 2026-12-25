import sys


def min_strokes(n, h):
    # h[i] is the number of coats panel i needs. Return the fewest strokes.
    rises = 0
    top = 0
    for i in range(n):
        rises += max(0, h[i] - h[i - 1])
        top = max(top, h[i])  # viz: panel
    return max(rises, top)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    print(min_strokes(n, h))


main()
