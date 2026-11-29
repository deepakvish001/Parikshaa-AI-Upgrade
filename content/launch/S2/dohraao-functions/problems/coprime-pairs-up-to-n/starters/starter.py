import sys


def count_coprime(n):
    # Return how many i in 1..n have gcd(i, n) == 1.
    # TODO: your code here
    return 0


def count_pairs(n):
    # Return how many pairs i < j <= n have gcd(i, j) == 1.
    # Tip: fix the bigger number j and use count_coprime.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(count_pairs(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
