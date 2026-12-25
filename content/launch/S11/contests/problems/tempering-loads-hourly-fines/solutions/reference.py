import sys


def least_fine(n, k, fine):
    # Return the smallest total fine.
    order = sorted(fine)
    total = [0] * (n + 1)
    for i, value in enumerate(order):
        total[i + 1] = total[i] + value
    best = [j * total[j] for j in range(n + 1)]
    for used in range(2, k + 1):
        now = [0] * (n + 1)
        stack = [(0, n, 0, n)]
        while stack:
            lo, hi, left, right = stack.pop()
            if lo > hi:
                continue
            mid = (lo + hi) // 2
            here = total[mid]
            costs = [best[i] + (mid - i) * (here - total[i]) for i in range(left, min(mid, right) + 1)]
            value = min(costs)
            cut = left + costs.index(value)
            now[mid] = value  # viz: cut
            stack.append((lo, mid - 1, left, cut))
            stack.append((mid + 1, hi, cut, right))
        best = now
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(least_fine(n, k, data[2:]))


main()
