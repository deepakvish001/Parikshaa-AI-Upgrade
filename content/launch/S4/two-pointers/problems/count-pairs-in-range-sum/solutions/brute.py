import sys

# Plainly correct: try every pair i < j of every case and count the sums from L to R.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, L, R = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    cnt = 0
    for i in range(n):
        for j in range(i + 1, n):
            if L <= a[i] + a[j] <= R:
                cnt += 1
    out.append(cnt)
print("\n".join(map(str, out)))
