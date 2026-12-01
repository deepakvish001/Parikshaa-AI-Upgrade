import sys


# Brute force: count the divisors of every number from 1 to n (in pairs up to
# the square root) and keep the ones with exactly 3. Only for small n.
def divisor_count(m):
    count = 0
    i = 1
    while i * i <= m:
        if m % i == 0:
            count += 1 if i * i == m else 2
        i += 1
    return count


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    out.append(str(sum(1 for m in range(1, n + 1) if divisor_count(m) == 3)))
print("\n".join(out))
