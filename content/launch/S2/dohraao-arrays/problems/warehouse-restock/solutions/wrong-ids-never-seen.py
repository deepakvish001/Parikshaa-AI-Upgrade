import sys

# Wrong: checks every id from 1 to 1000, also the ids that never appear in this test. Their total
# is 0, which is below r, so they are printed too.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    total = [0] * 1001
    for k in range(n):
        total[int(data[pos])] += int(data[pos + 1])
        pos += 2
    low = [str(i) for i in range(1, 1001) if total[i] < r]
    out.append(" ".join(low) if low else "OK")
sys.stdout.write("\n".join(out) + "\n")
