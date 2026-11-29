import sys


def count_coprime(n):
    # Start with all n numbers. For every distinct prime p of n, remove the
    # multiples of p: result = result / p * (p - 1). Each prime is used once.
    result = n
    m = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result = result // p * (p - 1)  # viz: factor
        p += 1
    if m > 1:
        # One prime bigger than the square root of what is left.
        result = result // m * (m - 1)  # viz: leftover
    return result


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = count_coprime(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
