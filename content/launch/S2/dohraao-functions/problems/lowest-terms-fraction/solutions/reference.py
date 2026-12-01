import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        a, b = b, a % b
    return a


def print_lowest(p, q, out):
    # Divide BOTH sides by the same gcd. gcd(0, q) = q, so 0/q becomes 0/1.
    g = gcd_of(p, q)  # viz: gcd
    out.append(str(p // g) + "/" + str(q // g))  # viz: print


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
