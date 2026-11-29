import sys


def is_prime(n):
    # 1 (and anything below 2) is not prime.
    if n < 2:
        return False
    # Divisors come in pairs, so checking i while i * i <= n is enough.
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def count_primes(l, r):
    # Both ends are included: the loop goes up to r itself.
    count = 0
    for k in range(l, r + 1):
        if is_prime(k):
            count += 1  # viz: found
    return count


def main():
    data = sys.stdin.buffer.read().split()
    l, r = int(data[0]), int(data[1])
    answer = count_primes(l, r)
    out = [str(answer)]  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
