import sys

# Bug: "product of the others = total / a[i]", done with the modular inverse a[i]^(MOD - 2).
# When a[i] = 0 the total is 0 and the inverse of 0 is 0, so it prints 0, but the
# product of the others need not be 0.
MOD = 10**9 + 7
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 1
for x in a:
    total = total * x % MOD
print(" ".join(str(total * pow(x, MOD - 2, MOD) % MOD) for x in a))
