import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        r = a % b
        a = b
        b = r  # viz: step
    return a


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        g = gcd_of(a, b)
        answer = "YES" if g == 1 else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
