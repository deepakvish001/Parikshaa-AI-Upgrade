import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    numbers = iter(int(x) for x in data[1:])
    steps = [[next(numbers) for _ in range(i + 1)] for i in range(n)]
    sys.setrecursionlimit(5000)

    def down(i, j):
        if i == n:
            return 0
        return steps[i][j] + min(down(i + 1, j), down(i + 1, j + 1))

    print(down(0, 0))


main()
