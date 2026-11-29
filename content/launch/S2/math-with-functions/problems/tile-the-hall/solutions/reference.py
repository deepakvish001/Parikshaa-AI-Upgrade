import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        a, b = b, a % b  # viz: step
    return a


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        side = gcd_of(a, b)
        # Divide first: a // side tiles along one wall, b // side along the other.
        count = (a // side) * (b // side)
        out.append(f"{side} {count}")  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
