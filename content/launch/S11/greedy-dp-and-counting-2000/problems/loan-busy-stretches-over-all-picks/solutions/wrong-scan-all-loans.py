import sys


MOD = 1000000007


def total_stretches(n, k, l, r):
    # Loan i is open on days l[i]..r[i]. Return the sum modulo 1000000007.
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    def choose(m):
        return fact[m] * inv[k] % MOD * inv[m - k] % MOD if m >= k else 0

    starts = sorted(l)
    ends = sorted(r)
    total = 0
    gone = 0
    i = 0
    while i < n:
        day = starts[i]
        j = i
        while j < n and starts[j] == day:
            j += 1
        while gone < n and ends[gone] < day - 1:
            gone += 1
        before = sum(1 for a, b in zip(l, r) if a <= day - 1 <= b)
        total = (total + choose(n - before) - choose(n - before - (j - i))) % MOD  # viz: add
        i = j
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    l = data[2::2]
    r = data[3::2]
    print(total_stretches(n, k, l, r))


main()
