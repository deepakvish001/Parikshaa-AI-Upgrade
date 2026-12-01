import sys

# Brute force: a while loop that subtracts k until nothing is left.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n, k = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    line = []
    while n > 0:
        line.append(str(n))
        n -= k
    out.append(" ".join(line))
print("\n".join(out))
