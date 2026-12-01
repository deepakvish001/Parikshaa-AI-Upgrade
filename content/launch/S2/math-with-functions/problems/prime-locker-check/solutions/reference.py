import sys


def is_prime(n):
    # 1 is not prime. Every prime is at least 2.
    if n < 2:
        return False  # viz: small
    # Divisors come in pairs, and one of each pair is at most sqrt(n).
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False  # viz: divisor
        i += 1
    return True  # viz: prime


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        answer = "YES" if is_prime(n) else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
