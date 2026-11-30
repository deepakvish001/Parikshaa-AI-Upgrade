import sys


def sum_at_even_positions(a):
    # Return the sum of the values at positions 2, 4, 6, ... (counting the first value as position 1).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(sum_at_even_positions(a)) + "\n")


main()
