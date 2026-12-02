import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    qs = [int(x) for x in data[1:1 + q]]
    N = max(max(qs), 2)
    # Sieve of Eratosthenes: is_p[x] = 1 when x is prime. Crossing starts at p * p.
    is_p = bytearray([1]) * (N + 1)
    is_p[0] = is_p[1] = 0
    p = 2
    while p * p <= N:
        if is_p[p]:
            is_p[p * p::p] = bytes(len(range(p * p, N + 1, p)))
        p += 1
    # Prefix maximum: gap_at[x], from_at[x] = the largest gap between consecutive primes <= x,
    # and the smaller prime of its first pair. gap_at[x] = 0 means fewer than 2 primes <= x.
    gap_at = [0] * (N + 1)
    from_at = [0] * (N + 1)
    last, best, best_from = 0, 0, 0
    for x in range(2, N + 1):
        if is_p[x]:
            if last > 0 and x - last > best:  # strictly larger: a tie keeps the earlier pair
                best, best_from = x - last, last  # viz: record
            last = x
        gap_at[x] = best
        from_at[x] = best_from
    out = []
    for n in qs:
        if gap_at[n] == 0:
            out.append("-1")
        else:
            out.append(f"{gap_at[n]} {from_at[n]} {from_at[n] + gap_at[n]}")  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
