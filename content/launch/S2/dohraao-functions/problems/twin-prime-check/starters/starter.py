import sys


def is_prime(n):
    # Return True if n is prime. Remember: 1 is not prime.
    # TODO: your code here
    return False


def is_twin_start(n):
    # Return True if n and n + 2 are both prime. Tip: use is_prime twice.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        out.append("YES" if is_twin_start(n) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
