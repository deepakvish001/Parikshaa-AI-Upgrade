import sys


def gcd_of(a, b):
    # Return the greatest common divisor of a and b.
    # TODO: your code here
    return 1


def lcm_of(a, b):
    # Return the least common multiple of a and b. Tip: use gcd_of.
    # TODO: your code here
    return 0


def lcm_one_to(n):
    # Return the lcm of all numbers 1, 2, ..., n. Tip: use lcm_of.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(lcm_one_to(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
