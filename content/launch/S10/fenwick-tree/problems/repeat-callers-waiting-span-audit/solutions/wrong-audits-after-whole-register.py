import sys


def waiting_span(n, log, asks):
    # log: the n house numbers. asks: list of (l, r), positions from 1. Return the list of answers.
    by_right = [[] for _ in range(n + 1)]
    for k, (l, r) in enumerate(asks):
        by_right[r].append((l, k))
    tree = [0] * (n + 1)
    answer = [0] * len(asks)
    seen = {}
    total = 0
    for i in range(1, n + 1):
        house = log[i - 1]
        p = seen.get(house, 0)
        if p:
            gap = i - p
            total += gap  # viz: gap
            j = p
            while j <= n:
                tree[j] += gap
                j += j & -j
        seen[house] = i
        for l, k in ([x for row in by_right for x in row] if i == n else []):
            before = 0
            j = l - 1
            while j:
                before += tree[j]
                j &= j - 1
            answer[k] = total - before
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    log = data[2:2 + n]
    it = iter(data[2 + n:])
    print(*waiting_span(n, log, list(zip(it, it))))


main()
