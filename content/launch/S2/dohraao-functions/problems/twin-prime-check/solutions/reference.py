import sys


def is_prime(n):
    # 0 and 1 are not prime.
    if n < 2:
        return False  # viz: small
    # 2 is the only even prime.
    if n % 2 == 0:
        return n == 2  # viz: even
    # Try odd divisors while i * i <= n.
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False  # viz: divisor
        i += 2
    return True  # viz: prime


def is_twin_start(n):
    # If n is not prime, is_prime(n + 2) is never called.
    return is_prime(n) and is_prime(n + 2)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        answer = "YES" if is_twin_start(n) else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
