import sys


# Wrong: starts the pair loop at i = 1, so the pair (1, n) adds n itself.
# The sum is then always more than n, and every n > 1 looks ABUNDANT.
def proper_divisor_sum(n):
    total = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                total += i
            else:
                total += i + partner
        i += 1
    return total


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    s = proper_divisor_sum(n)
    out.append("PERFECT" if s == n else "ABUNDANT" if s > n else "DEFICIENT")
print("\n".join(out))
