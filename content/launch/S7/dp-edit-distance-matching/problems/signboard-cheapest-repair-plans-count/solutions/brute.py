import sys


def go(a, b, i, j):
    if i == len(a):
        return (len(b) - j, 1)
    if j == len(b):
        return (len(a) - i, 1)
    ways = [go(a, b, i + 1, j + 1), go(a, b, i + 1, j), go(a, b, i, j + 1)]
    costs = [ways[0][0] + (a[i] != b[j]), ways[1][0] + 1, ways[2][0] + 1]
    low = min(costs)
    return (low, sum(w[1] for w, c in zip(ways, costs) if c == low))


def main():
    a, b = sys.stdin.read().split()
    cost, count = go(a, b, 0, 0)
    print(cost, count % 1000000007)


main()
