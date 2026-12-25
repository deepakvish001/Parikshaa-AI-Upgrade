import sys
from bisect import bisect_left, bisect_right


def possible_readings(n, a, b, come, go):
    # come and go are 0-indexed. Return (low, high) with indexes counted from 1, or None.
    for i in range(n):
        if not a <= go[i] - come[i] <= b:
            return None
    right = [n - 1] * n
    for i in range(n - 2, -1, -1):
        right[i] = right[i + 1] if go[i] - come[i + 1] >= a else i  # viz: right
    left = [0] * n
    for i in range(1, n):
        left[i] = left[i - 1] if go[i] - come[i - 1] <= b else i
    low = [0] * n
    high = [0] * n
    for i in range(n):
        low[i] = max(left[i], bisect_left(go, come[i] + a)) + 1
        j = i
        limit = bisect_right(go, come[i] + b) - 1
        while j < limit and go[j] - come[j + 1] >= a:
            j += 1
        high[i] = j + 1
    return low, high


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b = data[:3]
    result = possible_readings(n, a, b, data[3:3 + n], data[3 + n:])
    if result is None:
        print(-1)
    else:
        print("\n".join(f"{x} {y}" for x, y in zip(*result)))


main()
