import sys

# Bug: recomputes the maximum of the whole prefix after every round.
# Correct values, but 1 + 2 + ... + n steps: about 2 * 10^10 for n = 2 * 10^5.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
out = []
for i in range(n):
    out.append(max(a[:i + 1]))
print(" ".join(map(str, out)))
