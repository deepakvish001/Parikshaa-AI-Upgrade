import sys

# Mistake: writes x as a 63-digit binary string and reads character i. But a string is read
# from the left, where the highest bit is, so s[i] is bit 62 - i, not bit i.
data = sys.stdin.buffer.read().split()
x, q = int(data[0]), int(data[1])
s = format(x, "063b")
out = []
for t in range(q):
    i = int(data[2 + t])
    out.append("ON" if s[i] == "1" else "OFF")
sys.stdout.write("\n".join(out) + "\n")
