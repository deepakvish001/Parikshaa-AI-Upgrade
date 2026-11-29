import sys

# Bug: adds the numbers one by one. A strip from -10^9 to 10^9 is 2 * 10^9 + 1 additions,
# and there can be many such strips: far too slow.
data = sys.stdin.buffer.read().split()
q = int(data[0])
lines = []
for i in range(q):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    total = 0
    x = l
    while x <= r:
        total += x
        x += 1
    lines.append(str(total))
sys.stdout.write("\n".join(lines) + "\n")
