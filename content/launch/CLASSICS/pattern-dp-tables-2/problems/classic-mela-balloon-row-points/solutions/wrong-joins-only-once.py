import sys


def max_points(colour):
    # Return the largest total points.
    runs = []
    for c in colour:
        if runs and runs[-1][0] == c:
            runs[-1][1] += 1
        else:
            runs.append([c, 1])
    memo = {}

    def solve(l, r, k):
        if l > r:
            return 0
        key = (l, r, k)
        if key in memo:
            return memo[key]
        first, size = runs[l]
        total = size + k
        best = total * total + solve(l + 1, r, 0)
        for m in range(l + 2, r + 1):
            if runs[m][0] == first:
                size_m = runs[m][1]
                value = solve(l + 1, m - 1, 0) + solve(m + 1, r, 0) + (total + size_m) ** 2
                if value > best:
                    best = value
        memo[key] = best  # viz: stretch
        return best

    return solve(0, len(runs) - 1, 0)


def main():
    data = sys.stdin.read().split()
    print(max_points([int(x) for x in data[1:]]))


main()
