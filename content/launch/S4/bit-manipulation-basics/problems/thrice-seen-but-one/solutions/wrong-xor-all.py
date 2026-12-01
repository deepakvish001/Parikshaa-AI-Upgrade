import sys

# Bug: XORs every amount, the trick for "every value twice". A value seen 3 times XORs to itself
# (v ^ v ^ v = v), so the result mixes every tripled amount into the answer.
data = sys.stdin.buffer.read().split()
n = int(data[0])
ans = 0
for t in data[1:1 + n]:
    ans ^= int(t)
print(ans)
