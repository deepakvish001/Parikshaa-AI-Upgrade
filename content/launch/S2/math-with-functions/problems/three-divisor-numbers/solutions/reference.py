import sys


def is_prime(n):
    # 0 and 1 are not prime. Otherwise try divisors only while i * i <= n.
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def count_three_divisors(n):
    # A number has exactly 3 divisors only when it is p * p for a prime p
    # (its divisors are 1, p and p * p). So count the primes p with p * p <= n.
    count = 0
    p = 2
    while p * p <= n:
        if is_prime(p):
            count += 1  # viz: found
        p += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = count_three_divisors(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
