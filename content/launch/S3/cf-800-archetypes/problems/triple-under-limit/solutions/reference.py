import sys


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    # Try every triple a <= b <= c <= n: about n^3 / 6 = 1.35 * 10^6 triples for n = 200.
    # With c the longest side, "no angle above 90 degrees" is exactly a^2 + b^2 >= c^2,
    # and that already forces a + b > c, so the triple is a real triangle.
    count = 0
    for c in range(1, n + 1):
        for b in range(1, c + 1):
            for a in range(1, b + 1):
                if a * a + b * b >= c * c:
                    count += 1                                                 # viz: good
    sys.stdout.write(str(count) + "\n")                                        # viz: answer


main()
