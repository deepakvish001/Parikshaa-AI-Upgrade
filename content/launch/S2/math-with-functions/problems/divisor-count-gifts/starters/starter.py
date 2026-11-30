import sys


def count_divisors(n):
    # Return how many numbers from 1 to n divide n exactly.
    # Tip: divisors come in pairs (i, n // i); walk i while i * i <= n.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(count_divisors(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
