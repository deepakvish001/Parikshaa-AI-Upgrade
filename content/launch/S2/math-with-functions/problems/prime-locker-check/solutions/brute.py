import sys

# Brute force: count the divisors of n from 1 to n. A prime has exactly two: 1 and n.
# Far too slow for big n; it runs only on the small tests.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    n = int(data[k])
    divisors = 0
    for d in range(1, n + 1):
        if n % d == 0:
            divisors += 1
            if divisors > 2:
                break
    out.append("YES" if divisors == 2 else "NO")
print("\n".join(out))
