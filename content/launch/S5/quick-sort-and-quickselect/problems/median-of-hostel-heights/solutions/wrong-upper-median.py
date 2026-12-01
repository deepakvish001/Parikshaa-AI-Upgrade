import sys

# Wrong: takes index n // 2 after sorting. For odd n that is the middle, but for even n it is
# the UPPER of the two middle heights; the statement asks for the lower one, index (n - 1) // 2.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, d = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    m = sorted(a)[n // 2]
    out.append(f"{m} {sum(1 for h in a if abs(h - m) <= d)}")
sys.stdout.write("\n".join(out) + "\n")
