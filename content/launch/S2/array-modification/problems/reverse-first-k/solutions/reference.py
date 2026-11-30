import sys


def reverse_first_k(a, k):
    # Reverse boxes 0 to k - 1 in place; boxes k to n - 1 do not move.
    left = 0
    right = k - 1  # viz: start
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp  # viz: swap
        left += 1
        right -= 1


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    reverse_first_k(a, k)
    sys.stdout.write(" ".join(map(str, a)) + "\n")  # viz: print


main()
