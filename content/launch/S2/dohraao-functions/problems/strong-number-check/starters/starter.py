import sys


def factorial(d):
    # Return d! = 1 * 2 * ... * d. Remember: 0! is 1.
    # TODO: your code here
    return 0


def digit_factorial_sum(n):
    # Return the sum of factorial(digit) over every digit of n.
    # TODO: your code here
    return 0


def is_strong(n):
    # Return True if digit_factorial_sum(n) equals n.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        out.append("YES" if is_strong(n) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
