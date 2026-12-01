import sys

# Plainly correct: for every first bulb l, walk right until all 3 colours are seen at bulb r.
# Then every piece l..r, l..r+1, ..., l..n-1 holds all 3: that is n - r pieces.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
ans = 0
for l in range(n):
    seen = set()
    for r in range(l, n):
        seen.add(s[r])
        if len(seen) == 3:
            ans += n - r
            break
print(ans)
