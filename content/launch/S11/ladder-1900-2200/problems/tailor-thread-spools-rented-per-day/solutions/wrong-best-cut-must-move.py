import sys


def min_rent(n, k, col):
    prv = [0] * (n + 2)
    nxt = [n + 1] * (n + 2)
    seen = {}
    for i in range(1, n + 1):
        p = seen.get(col[i - 1], 0)
        prv[i] = p
        if p:
            nxt[p] = i
        seen[col[i - 1]] = i
    huge = 10**18
    old = [0] * (n + 1)
    for i in range(1, n + 1):
        old[i] = old[i - 1] + (i - prv[i] if prv[i] else 0)
    left, right, cost = 1, 0, 0
    for day in range(2, k + 1):
        new = [huge] * (n + 1)
        tasks = [(day, n, day - 1, n - 1)]
        while tasks:
            lo, hi, first, last = tasks.pop()
            if lo > hi:
                continue
            mid = (lo + hi) // 2
            while right < mid:
                right += 1
                if prv[right] >= left:
                    cost += right - prv[right]
            end = min(last, mid - 1)
            while left > first + 1:
                left -= 1
                if nxt[left] <= right:
                    cost += nxt[left] - left
            while right > mid:
                if prv[right] >= left:
                    cost -= right - prv[right]
                right -= 1
            while left < first + 1:
                if nxt[left] <= right:
                    cost -= nxt[left] - left
                left += 1
            best, at = huge, first
            for j in range(first, end + 1):
                while left <= j:
                    if nxt[left] <= right:
                        cost -= nxt[left] - left
                    left += 1
                value = old[j] + cost
                if value < best:
                    best, at = value, j
            new[mid] = best  # viz: cell
            tasks.append((lo, mid - 1, first, at))
            tasks.append((mid + 1, hi, min(at + 1, last), last))
        old = new
    return old[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    print(min_rent(n, k, data[2:]))


main()
