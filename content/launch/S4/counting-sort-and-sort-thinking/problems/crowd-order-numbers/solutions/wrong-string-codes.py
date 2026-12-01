import sys
from collections import Counter

# Bug: never turns the codes into numbers. On an equal count it compares the codes as strings,
# so "10" comes before "9".
data = sys.stdin.read().split()
n = int(data[0])
cnt = Counter(data[1:1 + n])
groups = sorted(cnt.items(), key=lambda kv: (-kv[1], kv[0]))
out = []
for v, c in groups:
    out.extend([v] * c)
print(" ".join(out))
