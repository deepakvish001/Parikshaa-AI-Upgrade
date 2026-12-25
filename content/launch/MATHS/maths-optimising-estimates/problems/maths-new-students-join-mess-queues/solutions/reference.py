import sys


def total_turns(n, k, a, c):
    # a[i] students stand at counter i, at most c[i] fit. Return the smallest sum of turn numbers or -1.
    if sum(c) - sum(a) < k:
        return -1
    low, high = 0, max(c)
    while low < high:
        mid = (low + high + 1) // 2
        need = sum(min(y, max(x, mid)) - x for x, y in zip(a, c))
        if need <= k:  # viz: level
            low = mid
        else:
            high = mid - 1
    total, used = 0, 0
    for x, y in zip(a, c):
        top = min(y, max(x, low))
        used += top - x
        total += top * (top + 1) // 2 - x * (x + 1) // 2
    return total + (k - used) * (low + 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(total_turns(n, k, data[2:2 + n], data[2 + n:2 + 2 * n]))


main()
