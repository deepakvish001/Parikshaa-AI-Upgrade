import sys

# Brute force: read the digits as text, add them, and test the sum
# against every number from 2 to sum - 1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = sum(int(ch) for ch in data[k])
    prime = s >= 2 and all(s % d != 0 for d in range(2, s))
    out.append("LUCKY" if prime else "PLAIN")
print("\n".join(out))
