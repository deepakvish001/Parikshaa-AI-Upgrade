import sys

sys.setrecursionlimit(20000)


def gcd_of(a, b):
    # Return gcd(a, b) with Euclid's rule, using recursion (no loop).
    # Base case: gcd(a, 0) = a. Recursive case: gcd(a, b) = gcd(b, a % b).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(gcd_of(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
