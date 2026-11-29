import sys


def digit_sum(n):
    # Return the sum of the digits of n.
    # TODO: your code here
    return 0


def is_prime(x):
    # Return True if x is prime. Remember: 0 and 1 are not prime.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        s = digit_sum(n)
        out.append("LUCKY" if is_prime(s) else "PLAIN")
    sys.stdout.write("\n".join(out) + "\n")


main()
