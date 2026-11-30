import sys


def print_divisors(n, parts):
    # Add every divisor of n to parts (as text), smallest first.
    # Loop 1: i goes up while i * i <= n. Loop 2: i comes back down and adds n // i.
    # TODO: your code here
    parts.append("0")


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        parts = []
        print_divisors(n, parts)
        out.append(" ".join(parts))
    sys.stdout.write("\n".join(out) + "\n")


main()
