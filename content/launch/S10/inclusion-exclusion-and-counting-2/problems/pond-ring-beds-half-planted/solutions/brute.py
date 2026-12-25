import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    colour = [0] * n
    for i in range(m):
        colour[data[3 + 2 * i] - 1] = data[4 + 2 * i]

    def fill(at):
        if at == n:
            return 1 if all(colour[i] != colour[i - 1] for i in range(n)) else 0
        if colour[at]:
            return fill(at + 1)
        total = 0
        for c in range(1, k + 1):
            colour[at] = c
            total += fill(at + 1)
        colour[at] = 0
        return total

    print(fill(0) % 1000000007)


main()
