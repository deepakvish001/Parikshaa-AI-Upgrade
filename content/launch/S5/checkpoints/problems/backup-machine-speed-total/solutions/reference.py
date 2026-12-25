import sys


def backup_total(speed):
    # Return the sum of backup speeds over all blocks.
    n = len(speed)
    left = [i - 1 for i in range(n + 2)]
    right = [i + 1 for i in range(n + 2)]
    total = 0
    for x in sorted(range(1, n + 1), key=lambda i: (speed[i - 1], i)):
        a, b = left[x], right[x]
        blocks = 0
        if a >= 1:
            blocks += (a - left[a]) * (b - x)
        if b <= n:
            blocks += (right[b] - b) * (x - a)
        total += blocks * speed[x - 1]  # viz: count
        right[a], left[b] = b, a
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(backup_total(data[1:]))


main()
