import sys

# BUG (speed): keeps the designs seen so far in a list, and "x not in seen" walks the
# whole list every time. With many different designs that is about n * n / 2 steps:
# 10^10 for 1 tray of 1.4 * 10^5 bangles.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    seen = []
    for x in data[pos + 2:pos + 2 + n]:
        if x not in seen:
            seen.append(x)
    pos += 2 + n
    d = len(seen)
    out.append(str(min(d + 1, n, m)))
print("\n".join(out))
