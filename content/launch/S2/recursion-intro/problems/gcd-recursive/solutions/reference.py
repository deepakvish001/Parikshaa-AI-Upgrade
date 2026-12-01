import sys

sys.setrecursionlimit(20000)


def gcd_of(a, b):
    # Base case: gcd(a, 0) = a.
    if b == 0:
        return a  # viz: base
    # Euclid's rule: gcd(a, b) = gcd(b, a % b). The second number gets smaller.
    r = a % b  # viz: step
    return gcd_of(b, r)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        answer = gcd_of(a, b)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
