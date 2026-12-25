import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    w = data[1:]

    def solve(i, j):
        if j - i < 2:
            return 0
        return min(solve(i, k) + solve(k, j) + w[i] * w[k] * w[j] for k in range(i + 1, j))

    print(solve(0, len(w) - 1))


main()
