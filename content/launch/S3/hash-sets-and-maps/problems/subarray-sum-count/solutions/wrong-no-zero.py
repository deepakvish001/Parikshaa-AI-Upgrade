import sys

# Bug: starts with an empty map instead of {0: 1}. A stretch that starts on day 1 needs the
# "empty prefix" 0 to be counted, so every such stretch is missed.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
seen = {}
pre = ans = 0
for x in data[2:2 + n]:
    pre += int(x)
    ans += seen.get(pre - k, 0)
    seen[pre] = seen.get(pre, 0) + 1
print(ans)
