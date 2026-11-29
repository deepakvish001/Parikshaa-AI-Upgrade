import sys


def sum_at_even_positions(a):
    # Positions 2, 4, 6, ... are boxes 1, 3, 5, ...: start at box 1 and jump by 2.
    total = 0
    for i in range(1, len(a), 2):
        total += a[i]  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(sum_at_even_positions(a)) + "\n")


main()
