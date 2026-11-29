import sys


def count_coprime(n):
    # Return how many k in 1..n have gcd(k, n) == 1.
    # Tip: find the distinct primes of n with a p * p <= m loop.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(count_coprime(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
