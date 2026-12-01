import sys

# Plainly correct: for each draw, put the a sold stubs of gate A and the b sold stubs of gate B in one list,
# sort it, and read place k.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
A = [int(x) for x in data[3:3 + n]]
B = [int(x) for x in data[3 + n:3 + n + m]]
pos = 3 + n + m
out = []
for _ in range(q):
    a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    box = sorted(A[:a] + B[:b])
    out.append(box[k - 1])
print("\n".join(map(str, out)))
