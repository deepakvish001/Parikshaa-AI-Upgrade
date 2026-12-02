import sys

# Mistake: finds the highest set bit by scanning bits 29 down to 0 and stopping at the first 1.
# The code 0 has no set bit, so it lands in no group and two 0s are never counted,
# although 0 AND 0 = 0 >= 0 XOR 0 = 0.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    cnt = [0] * 30
    for x in data[pos:pos + n]:
        x = int(x)
        for b in range(29, -1, -1):
            if (x >> b) & 1:
                cnt[b] += 1
                break
    pos += n
    out.append(str(sum(c * (c - 1) // 2 for c in cnt)))
print("\n".join(out))
