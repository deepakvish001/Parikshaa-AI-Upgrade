import sys


def best_row(k, a, d):
    # Return the list of grades of the best choice, or [] when k crates cannot be chosen.
    n = len(a)
    chain = [0] * n
    after = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        chain[i] = 1 + after[min(n, i + d[i])]  # viz: chain
        after[i] = max(after[i + 1], chain[i])
    if after[0] < k:
        return []
    ready = [[] for _ in range(k + 1)]
    for i in range(n):
        ready[min(k, n - i)].append(i)
    heap, start, row = [], 0, []
    for need in range(k, 0, -1):
        for i in ready[need]:
            heapq.heappush(heap, (-a[i], i + d[i], i))
        while heap and heap[0][2] < start:
            heapq.heappop(heap)
        if not heap:
            return []
        grade, start, _ = heapq.heappop(heap)
        row.append(-grade)  # viz: take
    return row


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, k = v[0], v[1]
    row = best_row(k, v[2:2 + n], v[2 + n:2 + 2 * n])
    print(" ".join(map(str, row)) if row else -1)


import heapq

main()
