import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    cross = [0] * n
    pairs = 0
    for i in range(n):
        a, b = c[i]
        for j in range(i + 1, n):
            x, y = c[j]
            if a < x < b < y or x < a < y < b:
                cross[i] += 1
                cross[j] += 1
                pairs += 1
    best = max(range(n), key=lambda i: (cross[i], -i))
    print(best + 1, cross[best], pairs - cross[best])


main()
