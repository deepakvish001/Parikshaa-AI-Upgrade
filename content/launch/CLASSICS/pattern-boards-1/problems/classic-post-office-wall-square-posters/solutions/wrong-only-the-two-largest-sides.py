import sys


def fewest_posters(n, m):
    # Return the fewest square posters that cover an n by m wall exactly.
    rows, cols = max(n, m), min(n, m)
    height = [0] * cols
    best = rows * cols

    def fill(used):
        nonlocal best
        if used >= best:
            return
        low = min(height)
        if low == rows:
            best = used
            return
        if used + 1 >= best:
            return
        left = height.index(low)
        widest = 1
        while left + widest < cols and widest < rows - low and height[left + widest] == low:
            widest += 1
        for side in range(widest, max(0, widest - 2), -1):
            height[left:left + side] = [low + side] * side
            fill(used + 1)  # viz: put
            height[left:left + side] = [low] * side

    fill(0)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(fewest_posters(data[2 * k + 1], data[2 * k + 2]))


main()
