import sys


def team_sizes(n, asked):
    # Return a list with the team size for each member in asked.
    sizes = [0] * len(asked)
    for j, k in enumerate(asked):
        first, last, total = k, k, 0
        while first <= n:
            total += min(last, n) - first + 1  # viz: level
            first, last = 2 * first, 2 * last + 1
        sizes[j] = total
    return sizes


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*team_sizes(data[0], data[2:]))


main()
