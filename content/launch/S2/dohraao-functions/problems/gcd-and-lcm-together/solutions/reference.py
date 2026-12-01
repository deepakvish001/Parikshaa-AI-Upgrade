import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    # Divide first, then multiply, with whole-number division //.
    return a // gcd_of(a, b) * b


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        g = gcd_of(a, b)  # viz: gcd
        l = lcm_of(a, b)  # viz: lcm
        out.append(str(g) + " " + str(l))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
