import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    # Divide first, then multiply: a // gcd is a whole number, so nothing grows past the answer.
    return a // gcd_of(a, b) * b


def solve(tokens, out):
    # One test case: three gaps in, one time out.
    a, b, c = int(next(tokens)), int(next(tokens)), int(next(tokens))
    ab = lcm_of(a, b)  # viz: ab
    answer = lcm_of(ab, c)  # viz: abc
    out.append(str(answer))  # viz: print


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
