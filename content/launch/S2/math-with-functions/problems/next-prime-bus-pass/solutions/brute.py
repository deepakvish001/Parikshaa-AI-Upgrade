import sys


# Brute force: a prime has exactly two divisors. Count the divisors of each
# candidate (in pairs up to the square root) and stop at the first count of 2.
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
    m = int(data[1 + k])
    while divisor_count(m) != 2:
        m += 1
    out.append(str(m))
print("\n".join(out))
