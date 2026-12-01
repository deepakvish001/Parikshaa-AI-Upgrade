import sys

# Brute force: try every d from 2 upward and divide it out while it divides n.
# The last d that divided n is the largest prime factor. Slow when n has a big prime factor.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    n = int(data[k])
    last = 1
    d = 2
    while n > 1:
        if n % d == 0:
            n //= d
            last = d
        else:
            d += 1
    out.append(str(last))
print("\n".join(out))
