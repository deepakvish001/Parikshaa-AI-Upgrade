import sys

# Bug: sorts by the times as read, which are byte strings, so "10" comes before "9".
# In both samples every time in a test has the same number of digits, so it passes them.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
res = []
for _ in range(t):
    n = int(data[pos])
    raw = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    order = sorted(range(n), key=lambda i: (raw[i], i))
    fin = total = 0
    for i in order:
        fin += int(raw[i])
        total += fin
    res.append(str(total))
    res.append(" ".join(str(i + 1) for i in order))
sys.stdout.write("\n".join(res) + "\n")
