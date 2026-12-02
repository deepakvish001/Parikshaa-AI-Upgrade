import sys

# Plainly correct: XOR the checksum of every stretch, and XOR a[i] ^ a[j] for every pair i < j.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    s1 = 0
    for l in range(n):
        cur = 0
        for r in range(l, n):
            cur ^= a[r]
            s1 ^= cur
    s2 = 0
    for i in range(n):
        for j in range(i + 1, n):
            s2 ^= a[i] ^ a[j]
    out.append(f"{s1} {s2}")
print("\n".join(out))
