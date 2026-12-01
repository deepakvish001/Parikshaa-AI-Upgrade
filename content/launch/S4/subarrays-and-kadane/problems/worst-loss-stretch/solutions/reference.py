import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:1 + n]]
    # Kadane for the smallest total. cur = smallest total of a stretch that ends on the current
    # day. A stretch has at least 1 day, so worst starts at day 1 alone, not at 0.
    cur = v[0]
    worst = v[0]  # viz: first
    for i in range(1, n):
        x = v[i]
        if cur > 0:
            # The stretch so far is a profit, so it only makes the loss smaller: start fresh.
            cur = x  # viz: fresh
        else:
            # cur <= 0: carrying the earlier days makes the total smaller (or keeps it).
            cur += x  # viz: extend
        if cur < worst:
            worst = cur  # viz: worse
    sys.stdout.write(f"{worst}\n")


main()
