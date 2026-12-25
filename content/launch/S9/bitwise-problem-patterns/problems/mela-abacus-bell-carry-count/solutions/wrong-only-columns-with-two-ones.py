import sys


def bell_rings(n, a):
    # a[i] is the value of bill i. Return the total number of carries over all pairs.
    half = n * (n - 1) // 2
    ones = [sum((v >> b) & 1 for v in a) for b in range(31)]
    return sum(c * (c - 1) // 2 for c in ones)
    total = half
    for k in range(1, max(a).bit_length() + 1):
        limit = 1 << k
        low = sorted(v & (limit - 1) for v in a)
        left, right, pairs = 0, n - 1, 0
        while left < right:
            if low[left] + low[right] >= limit:
                pairs += right - left
                right -= 1
            else:
                left += 1
        total += pairs  # viz: column
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(bell_rings(n, [int(v) for v in data[1:]]))


main()
