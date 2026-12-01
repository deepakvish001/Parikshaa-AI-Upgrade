import sys


def gcd_of(a, b):
    # Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
    # TODO: your code here
    return 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: use gcd_of to bring a:b to lowest terms
        p = a
        q = b
        out.append(str(p) + ":" + str(q))
    sys.stdout.write("\n".join(out) + "\n")


main()
