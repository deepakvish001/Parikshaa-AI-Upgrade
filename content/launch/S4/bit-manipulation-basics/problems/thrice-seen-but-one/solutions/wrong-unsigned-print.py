import sys

# Bug: counts the bits right, but prints the 64-bit pattern as an unsigned number. When bit 63 (the
# sign bit) is set, the answer is negative, and this prints answer + 2^64 instead.
data = sys.stdin.buffer.read().split()
n = int(data[0])
MASK = (1 << 64) - 1
u = [int(x) & MASK for x in data[1:1 + n]]
ans = 0
for b in range(64):
    cnt = sum((x >> b) & 1 for x in u)
    if cnt % 3 == 1:
        ans |= 1 << b
print(ans)
