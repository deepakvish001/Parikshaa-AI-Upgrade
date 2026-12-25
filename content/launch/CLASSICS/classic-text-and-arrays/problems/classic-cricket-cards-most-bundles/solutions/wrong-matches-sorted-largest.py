import sys


def most_bundles(runs, n):
    # Return the largest number of bundles.
    want = sorted(runs)
    top = -1
    total = 0
    for i in range(n):
        top = max(top, runs[i])
        total += top == want[i]
    return total
    low = [10**9] * (n + 1)
    for i in range(n - 1, -1, -1):
        low[i] = min(low[i + 1], runs[i])
    high = 0
    count = 0
    for i in range(n):
        high = max(high, runs[i])
        if high <= low[i + 1]:  # viz: cut
            count += 1
    return count


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    runs = [int(x) for x in data[1:]]
    print(most_bundles(runs, n))


main()
