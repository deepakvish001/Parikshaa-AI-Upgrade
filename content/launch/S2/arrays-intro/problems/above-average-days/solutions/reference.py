import sys


def count_at_or_above(a):
    # Loop 1 adds every day. Loop 2 compares each day with the average without dividing:
    # a[i] >= total / n is the same as a[i] * n >= total, and it needs no decimals.
    n = len(a)
    total = 0
    count = 0
    for i in range(n):
        total += a[i]  # viz: add
    for i in range(n):
        if a[i] * n >= total:  # viz: check
            count += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    sys.stdout.write(str(count_at_or_above(a)) + "\n")


main()
