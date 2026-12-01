import sys

# Right formula, but no special case for tiny n. With n = 2 it still prints 0 by luck;
# with n = 1, a[1] does not exist and Python stops with an IndexError.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = sorted(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + n
    out.append(str(min(a[n - 1] - a[1], a[n - 2] - a[0])))
sys.stdout.write("\n".join(out) + "\n")
