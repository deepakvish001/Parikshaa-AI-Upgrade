import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, K = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # The window is a[left..right]; prod is the product of its cards (1 for an empty window).
    # prod stays below K before each multiply, so it stays below K * 1000 = 10^9.
    left = 0
    prod = 1
    count = 0
    for right in range(n):
        prod *= a[right]
        # Shrink while the product is too big. left <= right stops an empty window: with K = 1
        # even the empty product 1 is not below K, and there is nothing left to remove.
        while left <= right and prod >= K:
            prod //= a[left]
            left += 1  # viz: shrink
        # Every block that ends at right and starts at left..right has a product below K.
        count += right - left + 1  # viz: add
    sys.stdout.write(f"{count}\n")


main()
