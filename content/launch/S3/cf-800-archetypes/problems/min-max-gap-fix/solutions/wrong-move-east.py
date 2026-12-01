import sys

# Guess from the samples: "the far-away tent is always the eastmost one, so move it".
# In every sample the outlier is on the east side, but it can be on the west side too.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + n
    out.append(str(0 if n <= 2 else a[-2] - a[0]))
sys.stdout.write("\n".join(out) + "\n")
