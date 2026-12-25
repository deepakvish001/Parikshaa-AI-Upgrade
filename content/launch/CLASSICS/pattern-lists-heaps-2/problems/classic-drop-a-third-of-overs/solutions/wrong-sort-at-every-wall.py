import sys
import heapq


def min_difference(n, runs):
    # runs has 3n numbers. Return the smallest early sum minus late sum.
    return min(sum(sorted(runs[:w])[:n]) - sum(sorted(runs[w:])[-n:]) for w in range(n, 2 * n + 1))
    left = [0] * (3 * n)
    low = [-x for x in runs[:n]]
    heapq.heapify(low)
    total = sum(runs[:n])
    left[n - 1] = total
    for i in range(n, 2 * n):
        total += runs[i] + heapq.heappushpop(low, -runs[i])  # viz: left
        left[i] = total
    high = runs[2 * n:]
    heapq.heapify(high)
    late = sum(high)
    best = left[2 * n - 1] - late
    for i in range(2 * n - 1, n - 1, -1):
        late += runs[i] - heapq.heappushpop(high, runs[i])  # viz: right
        best = min(best, left[i - 1] - late)  # viz: wall
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(min_difference(data[0], data[1:]))


main()
