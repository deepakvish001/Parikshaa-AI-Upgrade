import sys

# Bug: only tries to repaint the whole strip in one colour, so the answer is
# min(zeros, ones). It forgets every cut in the middle, like 0011 from 0101 with 1 repaint.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(t):
    s = data[2 + 2 * k]
    ones = s.count(b"1")
    out.append(min(ones, len(s) - ones))
sys.stdout.write("\n".join(map(str, out)) + "\n")
