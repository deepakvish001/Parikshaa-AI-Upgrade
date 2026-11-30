import sys


def reverse_range(a, left, right):
    # Reverse the boxes a[left..right] in place with two pointers.
    while left < right:
        a[left], a[right] = a[right], a[left]  # viz: swap
        left += 1
        right -= 1


def reverse_blocks(a, k):
    # Reverse every block of k boxes. The last block may be shorter; it is reversed too.
    n = len(a)
    for start in range(0, n, k):
        end = min(start + k, n) - 1  # viz: block
        reverse_range(a, start, end)


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    reverse_blocks(a, k)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
