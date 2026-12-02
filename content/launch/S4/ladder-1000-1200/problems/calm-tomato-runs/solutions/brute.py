import sys

# Plainly correct: for every first day i, check the k nights of the run i .. i + k one by one.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1]); pos += 2
    a = [int(v) for v in data[pos:pos + n]]; pos += n
    ans = 0
    for i in range(n - k):
        if all(a[j] < 2 * a[j + 1] for j in range(i, i + k)):
            ans += 1
    out.append(str(ans))
print("\n".join(out))
