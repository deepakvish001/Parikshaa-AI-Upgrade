import sys
from math import isqrt


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    ranges = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(t)]
    # Base primes: every prime up to sqrt(max R) <= 10^6, by a plain sieve.
    top = isqrt(max(r for _, r in ranges))
    base = bytearray([1]) * (top + 1)
    base[0:2] = b"\x00\x00"[: min(2, top + 1)]
    p = 2
    while p * p <= top:
        if base[p]:
            base[p * p::p] = bytes(len(range(p * p, top + 1, p)))
        p += 1
    primes = [x for x in range(2, top + 1) if base[x]]
    out = []
    for L, R in ranges:
        size = R - L + 1
        seg = bytearray([1]) * size  # seg[i] stands for the number L + i
        for p in primes:
            if p * p > R:
                break
            # First multiple of p to cross: at least p * p (so p itself stays), and at least L.
            start = max(p * p, (L + p - 1) // p * p)  # viz: cross
            if start <= R:
                seg[start - L::p] = bytes((R - start) // p + 1)
        if L == 1:
            seg[0] = 0  # 1 is not a prime
        out.append(str(seg.count(1)))  # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
