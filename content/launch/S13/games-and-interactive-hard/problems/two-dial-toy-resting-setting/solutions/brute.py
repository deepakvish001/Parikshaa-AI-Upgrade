import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k = data[:2]
    rules = [data[2 + 4 * i:6 + 4 * i] for i in range(k)]
    x = 1
    while x <= n:
        y = 1
        while y <= n:
            left = max([1] + [p for a, b, p, q in rules if x >= a and y >= b])
            right = max([1] + [q for a, b, p, q in rules if x >= a and y >= b])
            if left == x and right == y:
                print(x, y)
                return
            y += 1
        x += 1


main()
