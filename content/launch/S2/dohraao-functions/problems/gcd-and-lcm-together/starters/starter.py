import sys


def gcd_of(a, b):
    # Return the gcd of a and b with Euclid's rule.
    # TODO: your code here
    return 1


def lcm_of(a, b):
    # Return the lcm of a and b. Tip: divide by the gcd first, then multiply, and use //.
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
        out.append(str(gcd_of(a, b)) + " " + str(lcm_of(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
