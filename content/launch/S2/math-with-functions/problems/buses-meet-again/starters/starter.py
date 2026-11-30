import sys


def gcd_of(a, b):
    # Return the greatest common divisor of a and b (Euclid).
    # TODO: your code here
    return 1


def lcm_of(a, b):
    # Return the least common multiple of a and b.
    # Tip: divide first, then multiply: a // gcd_of(a, b) * b.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        out.append(str(lcm_of(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
