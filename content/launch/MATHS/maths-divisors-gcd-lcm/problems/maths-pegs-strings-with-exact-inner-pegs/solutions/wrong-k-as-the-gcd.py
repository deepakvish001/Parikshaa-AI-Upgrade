import sys


MOD = 1000000007


def count_strings(w, h, k):
    g = max(1, k)
    total = 0
    if g <= w:
        total += (h + 1) * (w + 1 - g)
    if g <= h:
        total += (w + 1) * (h + 1 - g)
    limit = min(w, h) // g
    mu = [1] * (limit + 1)
    composite = bytearray(limit + 1)
    for p in range(2, limit + 1):
        if not composite[p]:
            composite[p * p::p] = b"\x01" * len(range(p * p, limit + 1, p))
            mu[p::p] = [-v for v in mu[p::p]]
            mu[p * p::p * p] = [0] * len(range(p * p, limit + 1, p * p))
    for d in range(1, limit + 1):
        step = g * d
        cw, ch = w // step, h // step
        across = cw * (w + 1) - step * cw * (cw + 1) // 2
        up = ch * (h + 1) - step * ch * (ch + 1) // 2
        total += 2 * mu[d] * across * up  # viz: term
    return total % MOD


def main():
    w, h, k = map(int, sys.stdin.read().split())
    print(count_strings(w, h, k))


main()
