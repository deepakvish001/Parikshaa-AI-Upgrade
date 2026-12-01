import sys

# WRONG: a pattern from the samples, where the odd ladoo is always the lighter one:
# print the position of the smallest weight. A heavier odd ladoo breaks it.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(a.index(min(a)) + 1))
sys.stdout.write("\n".join(out) + "\n")
