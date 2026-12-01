import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        r = a % b
        a = b
        b = r
    return a


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        g = gcd_of(a, b)  # viz: gcd
        # Divide BOTH sides by the same g, so the ratio stays the same.
        p = a // g
        q = b // g
        out.append(str(p) + ":" + str(q))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
