import sys

# Bug: the map starts empty instead of {0: 1}. The balance before the first reading is never
# counted, so every balanced stretch that starts at reading 1 is missed.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
bal = 0
ans = 0
for i in range(1, n + 1):
    bal += 1 if int(data[i]) % 2 != 0 else -1
    c = cnt.get(bal, 0)
    ans += c
    cnt[bal] = c + 1
print(ans)
