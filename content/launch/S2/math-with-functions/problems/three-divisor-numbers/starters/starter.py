import sys


def is_prime(n):
    # Return True if n is prime, else False. Remember: 0 and 1 are not prime.
    # TODO: your code here
    return False


def count_three_divisors(n):
    # Return how many numbers from 1 to n have exactly 3 divisors.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(count_three_divisors(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
