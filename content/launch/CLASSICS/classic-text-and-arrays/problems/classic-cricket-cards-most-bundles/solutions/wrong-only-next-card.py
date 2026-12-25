import sys


def most_bundles(runs, n):
    # Return the largest number of bundles.
    low = [10**9] * (n + 1)
    for i in range(n - 1, -1, -1):
        low[i] = min(low[i + 1], runs[i])
    high = 0
    count = 0
    for i in range(n):
        high = max(high, runs[i])
        if i == n - 1 or high <= runs[i + 1]:
            count += 1
    return count


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    runs = [int(x) for x in data[1:]]
    print(most_bundles(runs, n))


main()
