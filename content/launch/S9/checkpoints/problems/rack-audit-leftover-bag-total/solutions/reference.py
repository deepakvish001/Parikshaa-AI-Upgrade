import sys


def total_left(a):
    # Return the number of bags left, added over the audits of all stretches.
    prefix = [0]
    for i, value in enumerate(a):
        sign = 1 if (value + i) % 2 == 0 else -1
        prefix.append(prefix[-1] + sign)
    prefix.sort()
    m = len(prefix)
    total = 0
    for i, p in enumerate(prefix):
        total += p * (2 * i - (m - 1))  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    print(total_left([int(x) for x in data[1:]]))


main()
