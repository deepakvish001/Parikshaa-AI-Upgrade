import sys


def largest_prime_factor(n):
    # Return the largest prime that divides n (n >= 2).
    # Tip: divide out each factor while i * i <= n, then look at what is left.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        out.append(str(largest_prime_factor(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
