import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    # Primes up to 31623 (31623^2 > 10^9) with a sieve: trial division by primes only.
    lim = 31623
    mark = bytearray([1]) * (lim + 1)
    mark[0] = mark[1] = 0
    for i in range(2, int(lim ** 0.5) + 1):
        if mark[i]:
            mark[i * i::i] = bytearray(len(range(i * i, lim + 1, i)))
    primes = [i for i in range(2, lim + 1) if mark[i]]
    out = []
    for c in range(t):
        n = int(data[1 + c])
        # p = the smallest prime factor of n (n itself if no prime up to sqrt(n) divides it).
        p = n
        for q in primes:
            if q * q > n:
                break
            if n % q == 0:
                p = q
                break
        best_a = n // p  # viz: found
        # a = n / p divides b = n - a, so the first common beat is b itself.
        a = best_a
        b = n - a
        out.append(f"{b} {a} {b}")  # viz: pair
    sys.stdout.write("\n".join(out) + "\n")


main()
