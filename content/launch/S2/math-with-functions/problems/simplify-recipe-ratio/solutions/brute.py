import sys

# Brute force: walk the divisor pairs of a and keep the biggest one that also
# divides b. Then divide both sides by it.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    best = 1
    i = 1
    while i * i <= a:
        if a % i == 0:
            for d in (i, a // i):
                if d > best and b % d == 0:
                    best = d
        i += 1
    out.append(f"{a // best}:{b // best}")
print("\n".join(out))
