import sys

# Mistake: calls a night a crash only when the price falls to strictly less than half
# (a[j] > 2 * a[j + 1]). A fall to exactly half is a crash too. On 600000000 -> 300000000 it
# sees no crash and counts too many calm runs.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1]); pos += 2
    a = [int(v) for v in data[pos:pos + n]]; pos += n
    cnt = ans = 0
    for j in range(n - 1):
        if a[j] > 2 * a[j + 1]:
            cnt += 1
        if j >= k and a[j - k] > 2 * a[j - k + 1]:
            cnt -= 1
        if j >= k - 1 and cnt == 0:
            ans += 1
    out.append(str(ans))
print("\n".join(out))
