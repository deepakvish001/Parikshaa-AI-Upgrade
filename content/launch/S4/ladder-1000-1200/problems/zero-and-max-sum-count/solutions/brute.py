import sys
from itertools import product

MOD = 1_000_000_007

# Plainly correct for tiny cases: list every way the n students can pick codes from 0 to
# 2^k - 1, keep the lists whose AND is 0, find the largest total among them and count the
# lists that reach it. When that is too many lists ((2^k)^n > 200000), it falls back to the
# slow product of k factors n (correct, but O(k); used only with k up to 10^6).
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    if k <= 20 and n <= 20 and (2 ** k) ** n <= 200000:
        best, ways = -1, 0
        for codes in product(range(2 ** k), repeat=n):
            a = codes[0]
            for x in codes[1:]:
                a &= x
            if a != 0:
                continue
            s = sum(codes)
            if s > best:
                best, ways = s, 1
            elif s == best:
                ways += 1
        out.append(str(ways % MOD))
    else:
        ans = 1
        for _ in range(k):
            ans = ans * (n % MOD) % MOD
        out.append(str(ans))
print("\n".join(out))
