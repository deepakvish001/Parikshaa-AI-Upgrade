import sys


def is_prime(n):
    # Return True if n is prime, False otherwise.
    # TODO: your code here
    return False


def nearest_prime(n):
    # Return the prime closest to n; on a tie, the smaller one.
    # Tip: try distances d = 0, 1, 2, ... and look below before above.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(nearest_prime(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
