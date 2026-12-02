import sys

# Mistake: lays the endless line A J P A J P ... under the row only one way, with A under
# child 1. A group may start at any letter of the line, so the 2 other ways are lost.
# On APJP with k = 3 it prints 2 instead of 1.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
s = data[2].decode()
pat = "AJP"
best = k
cnt = 0
for i in range(n):
    if s[i] != pat[i % 3]:
        cnt += 1
    if i >= k and s[i - k] != pat[(i - k) % 3]:
        cnt -= 1
    if i >= k - 1:
        best = min(best, cnt)
print(best)
