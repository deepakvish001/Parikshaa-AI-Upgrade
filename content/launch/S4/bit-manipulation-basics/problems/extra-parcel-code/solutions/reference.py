import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    b = [int(t) for t in data[1 + n:2 + 2 * n]]
    # x ^ x = 0 and x ^ 0 = x, and the order does not matter: every code that is in both
    # lists cancels with its partner, and only the extra code is left.
    acc = 0
    for v in a:
        acc ^= v  # viz: a
    for v in b:
        acc ^= v  # viz: b
    sys.stdout.write(f"{acc}\n")


main()
