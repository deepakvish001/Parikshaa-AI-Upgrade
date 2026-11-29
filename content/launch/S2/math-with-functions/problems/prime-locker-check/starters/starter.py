import sys


def is_prime(n):
    # Return True if n is prime, else False.
    # Tip: try i = 2, 3, 4, ... while i * i <= n.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        out.append("YES" if is_prime(n) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
