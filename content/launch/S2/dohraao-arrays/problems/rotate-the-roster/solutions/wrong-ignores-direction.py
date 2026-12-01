import sys

# Wrong: reads the direction but never uses it, so every roster turns left, also the ones marked R.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 3
    names = [x.decode() for x in data[pos:pos + n]]
    pos += n
    s = k % n
    out.append(" ".join(names[s:] + names[:s]))
sys.stdout.write("\n".join(out) + "\n")
