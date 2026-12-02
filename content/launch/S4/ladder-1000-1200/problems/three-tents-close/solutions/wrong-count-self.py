import sys

# Mistake: counts the sites in the stretch as m = r - l + 1, which includes site r itself.
# Site r is already 1 of the 3 tents, so the other 2 must come from the r - l sites before it.
# On 1 2 3 4 7 with d = 3 it prints 11 instead of 4.
data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]
l = 0
ans = 0
for r in range(n):
    while x[r] - x[l] > d:
        l += 1
    m = r - l + 1
    ans += m * (m - 1) // 2
print(ans)
