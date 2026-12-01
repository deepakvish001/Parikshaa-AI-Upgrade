import sys


def count_coprime(n):
    result = n
    m = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result = result // p * (p - 1)
        p += 1
    if m > 1:
        result = result // m * (m - 1)
    return result


# Wrong: counts pairs with i <= j, so j = 1 adds count_coprime(1) = 1 for the
# pair (1, 1). Every answer comes out one too big.
def count_pairs(n):
    total = 0
    for j in range(1, n + 1):
        total += count_coprime(j)
    return total


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(count_pairs(int(data[1 + k]))) for k in range(t)))
