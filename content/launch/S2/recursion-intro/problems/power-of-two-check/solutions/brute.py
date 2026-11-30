import sys

# Brute force: list every power of two up to 10^18 and check if n is one of them.
powers = []
p = 1
while p <= 10**18:
    powers.append(p)
    p *= 2
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n = int(data[1 + k])
    out.append("YES" if n in powers else "NO")
print("\n".join(out))
