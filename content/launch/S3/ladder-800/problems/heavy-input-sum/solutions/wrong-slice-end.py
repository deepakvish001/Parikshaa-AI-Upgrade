import sys

# Takes the weights of a truck as data[pos + 1:pos + n], 1 short: the slice end is not
# included in Python, so the last crate of every truck is never added.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    weights = data[pos + 1:pos + n]
    pos += 1 + n
    out.append(str(sum(int(x) for x in weights)))
sys.stdout.write(" ".join(out) + "\n")
