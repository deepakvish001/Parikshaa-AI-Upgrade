import sys

# Bug: stores x as the best of its digit sum before checking for a partner, so x can pair with
# itself: a coupon that is alone in its digit-sum class still gives the "pair" x + x.
data = sys.stdin.read().split()
n = int(data[0])
best = {}
ans = -1
for t in data[1:1 + n]:
    x = int(t)
    s = sum(map(int, t))
    best[s] = max(best.get(s, 0), x)
    ans = max(ans, best[s] + x)
print(ans)
