import sys

# Prints the loop index i itself. The days in the statement start from 1, so every found
# day comes out 1 too small (and a catch-up on day 1 prints 0).
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    b = [int(x) for x in data[pos + 2 + n:pos + 2 + 2 * n]]
    pos += 2 + 2 * n
    diya, aarav, day = 0, s, -1
    for i in range(n):
        diya += a[i]
        aarav += b[i]
        if diya >= aarav:
            day = i
            break
    out.append(str(day))
sys.stdout.write("\n".join(out) + "\n")
