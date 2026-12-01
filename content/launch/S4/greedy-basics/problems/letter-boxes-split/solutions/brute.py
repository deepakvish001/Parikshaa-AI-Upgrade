import sys

# Plainly correct, and a different idea from the reference: a cut after position b is allowed
# exactly when the letters before the cut and the letters after it have nothing in common.
# Every allowed cut can be taken at the same time, so the answer takes all of them.
# Letter sets are kept as 26-bit masks, built once from the left and once from the right.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
left = [0] * n    # left[b]: letters of s[0..b]
right = [0] * n   # right[b]: letters of s[b..n-1]
m = 0
for b in range(n):
    m |= 1 << (ord(s[b]) - 97)
    left[b] = m
m = 0
for b in range(n - 1, -1, -1):
    m |= 1 << (ord(s[b]) - 97)
    right[b] = m
cuts = [b for b in range(n - 1) if left[b] & right[b + 1] == 0]
sizes = []
prev = -1
for b in cuts + [n - 1]:
    sizes.append(b - prev)
    prev = b
print(len(sizes))
print(" ".join(map(str, sizes)))
