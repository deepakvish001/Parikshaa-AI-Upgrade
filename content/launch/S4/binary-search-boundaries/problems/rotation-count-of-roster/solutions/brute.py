import sys

# Plainly correct: the chart was turned right k times, so the smallest number moved from index 0 to index k.
# Print the index of the smallest number, found by looking at every number.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(a.index(min(a))))
print("\n".join(out))
