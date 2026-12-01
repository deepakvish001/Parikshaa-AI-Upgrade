import sys

# Bug: counts the handshakes one pair at a time. O(n^2) per reunion: about 1.25 * 10^9
# steps for n = 50000, and far more for n = 2 * 10^9.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    n = int(data[1 + i])
    count = 0
    for a in range(n):
        for b in range(a + 1, n):
            count += 1
    out.append(str(count))
print("\n".join(out))
