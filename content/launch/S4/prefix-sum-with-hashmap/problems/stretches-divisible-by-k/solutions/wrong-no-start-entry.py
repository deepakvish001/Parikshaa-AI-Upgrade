import sys

# Bug: the map starts empty instead of {0: 1}. pre[0] = 0 is never counted, so every stretch
# that starts on day 1 (a whole prefix whose total is a multiple of k) is missed.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
cnt = {}
pre = 0
ans = 0
for i in range(n):
    pre += int(data[2 + i])
    rem = pre % k
    c = cnt.get(rem, 0)
    ans += c
    cnt[rem] = c + 1
print(ans)
