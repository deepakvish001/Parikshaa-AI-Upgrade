import sys

# Brute force: walk past whole halls one at a time, taking s students away each time,
# until the roll number falls inside the current hall.
data = sys.stdin.read().split()
h, s, q = int(data[0]), int(data[1]), int(data[2])
out = []
for i in range(q):
    left = int(data[3 + i])
    hall = 1
    while left > s:
        left -= s
        hall += 1
    out.append(f"{hall} {left}")
print("\n".join(out))
