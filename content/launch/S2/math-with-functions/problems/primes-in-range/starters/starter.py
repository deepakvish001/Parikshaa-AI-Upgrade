import sys


def is_prime(n):
    # Return True if n is prime. Remember: 1 is not prime.
    # TODO: your code here
    return False


def count_primes(l, r):
    # Return how many numbers from l to r (both included) are prime. Use is_prime.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    l, r = int(data[0]), int(data[1])
    sys.stdout.write(str(count_primes(l, r)) + "\n")


main()
