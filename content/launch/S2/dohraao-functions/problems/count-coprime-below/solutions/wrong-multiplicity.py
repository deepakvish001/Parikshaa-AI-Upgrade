import sys


# Wrong: applies result / p * (p - 1) every time p divides, not once per
# distinct prime. For 12 = 2 * 2 * 3 it uses 2 twice and prints 2, not 4.
def count_coprime(n):
    result = n
    m = n
    p = 2
    while p * p <= m:
        while m % p == 0:
            m //= p
            result = result // p * (p - 1)
        p += 1
    if m > 1:
        result = result // m * (m - 1)
    return result


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(count_coprime(int(data[1 + k]))) for k in range(t)))
