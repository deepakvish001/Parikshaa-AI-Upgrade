import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    ns = [int(x) for x in data[1:1 + q]]
    m = max(ns)
    # is_prime[x] = 1 when x is prime. 0 and 1 are not prime.
    is_prime = [1] * (m + 1)
    is_prime[0] = 0
    is_prime[1] = 0
    # cnt[x] will hold how many primes are in 1..x, filled after the sieve.
    cnt = [0] * (m + 1)
    p = 2
    while p * p <= m:
        if is_prime[p]:
            # Cross out p * p, p * p + p, ...; the smaller multiples were crossed by smaller primes.
            is_prime[p * p::p] = [0] * len(range(p * p, m + 1, p))  # viz: cross
        p += 1
    # Fill cnt in 1 pass. The query n then costs 1 lookup.
    c = 0
    for x in range(m + 1):
        c += is_prime[x]
        cnt[x] = c
    out = []
    for n in ns:
        out.append(cnt[n])  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
