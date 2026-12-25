import sys


def fewest_peeled(s):
    n = len(s)
    cost = [0] * n
    for i in range(n - 2, -1, -1):
        inside = 0
        c = s[i]
        left = 0
        for j in range(i + 1, n):
            below = cost[j]
            if s[j] == c:
                left = inside
            else:
                left = (below if below < left else left) + 1
            cost[j] = left  # viz: cell
            inside = below
    return cost[n - 1]


def main():
    print(fewest_peeled(sys.stdin.read().strip()))


main()
