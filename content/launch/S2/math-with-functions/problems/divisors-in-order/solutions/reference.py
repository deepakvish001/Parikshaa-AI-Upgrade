import sys


def print_divisors(n, parts):
    # Loop 1, going up: every small divisor i (i * i <= n), smallest first.
    i = 1
    while i * i <= n:
        if n % i == 0:
            parts.append(str(i))  # viz: up
        i += 1
    # Now i * i > n. Step back to the last i with i * i <= n.
    i -= 1
    # Loop 2, going down: the partner n // i of each small divisor. As i goes down,
    # n // i goes up, so the big divisors also come out smallest first.
    while i >= 1:
        # Skip the square root: when i * i == n, the partner is i itself, already printed.
        if n % i == 0 and i * i != n:
            parts.append(str(n // i))  # viz: down
        i -= 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        parts = []  # the text printed on this line, kept so we can write once at the end
        print_divisors(n, parts)
        out.append(" ".join(parts))
    sys.stdout.write("\n".join(out) + "\n")


main()
