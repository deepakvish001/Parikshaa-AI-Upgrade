import sys


def count_digits(n):
    # Return how many digits n has. n is at least 1.
    # TODO: your code here
    return 0


def power(base, exp):
    # Return base raised to exp, with a loop. power(x, 0) is 1.
    # TODO: your code here
    return 1


def digit_power_sum(n):
    # Return the sum of every digit of n raised to count_digits(n).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for i in range(1, t + 1):
        n = int(data[i])
        out.append("YES" if digit_power_sum(n) == n else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
