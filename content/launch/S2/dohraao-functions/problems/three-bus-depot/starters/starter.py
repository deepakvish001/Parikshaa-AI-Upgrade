import sys


def gcd_of(a, b):
    # Return the gcd of a and b with Euclid's rule.
    # TODO: your code here
    return 1


def lcm_of(a, b):
    # Return the lcm of a and b. Tip: divide by the gcd first, then multiply.
    # TODO: your code here
    return 0


def solve(tokens, out):
    # One test case: read three gaps, add the first time all three buses leave together.
    a, b, c = int(next(tokens)), int(next(tokens)), int(next(tokens))
    out.append(str(lcm_of(lcm_of(a, b), c)))


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
