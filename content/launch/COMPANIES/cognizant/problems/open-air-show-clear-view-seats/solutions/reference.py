import sys


def clear_views(height):
    m = len(height[0])
    tallest = [0] * m
    total = 0
    for row in height:
        for c in range(m):
            front = max(tallest[max(0, c - 1):c + 2])
            if row[c] > front:
                total += 1  # viz: see
        for c in range(m):
            tallest[c] = max(tallest[c], row[c])
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(clear_views([data[2 + r * m:2 + (r + 1) * m] for r in range(n)]))


main()
