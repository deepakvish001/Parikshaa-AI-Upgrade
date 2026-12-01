import sys

# Plainly correct: a separate count list, cnt[v] for ward v.
data = sys.stdin.read().split()
n = int(data[0])
cnt = [0] * (n + 1)
for x in data[1:1 + n]:
    cnt[int(x)] += 1
print(" ".join(map(str, cnt[1:])))
