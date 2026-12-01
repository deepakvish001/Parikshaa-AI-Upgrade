import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    r = [int(x) for x in data[2:2 + n]]
    # The window is r[left..right] and total is its sum. Values are never negative, so a
    # window's total only grows when it grows and only falls when it shrinks.
    left = 0
    total = 0
    count = 0
    for right in range(n):
        total += r[right]
        # Too much rain: drop days from the left. An empty window totals 0 <= S, so the loop
        # always stops by then.
        while total > S:
            total -= r[left]
            left += 1  # viz: shrink
        # Every block that ends at right and starts at left..right totals at most S.
        count += right - left + 1  # viz: add
    sys.stdout.write(f"{count}\n")


main()
