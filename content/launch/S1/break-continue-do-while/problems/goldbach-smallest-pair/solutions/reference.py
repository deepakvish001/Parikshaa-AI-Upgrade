import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    q = 0
    for p in range(2, n // 2 + 1):
        q = n - p
        p_prime = True
        d = 2
        while d * d <= p:
            if p % d == 0:
                p_prime = False              # viz: p-divisor
                break
            d += 1
        if not p_prime:
            continue
        q_prime = True
        d = 2
        while d * d <= q:
            if q % d == 0:
                q_prime = False              # viz: q-divisor
                break
            d += 1
        if q_prime:
            break                            # viz: found
    print(p, q)                              # viz: print


main()
