import sys


def gcd_of(a, b):
    # Return the gcd of a and b with Euclid's rule.
    # TODO: your code here
    return 1


def print_lowest(p, q, out):
    # Add the fraction p/q in lowest terms to out, as the text "p/q".
    # Tip: divide both sides by gcd_of(p, q).
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        p, q = int(data[pos]), int(data[pos + 1])
        pos += 2
        print_lowest(p, q, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
