import sys

# Brute force: from every student, look right one by one and keep the tallest student passed so far.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    ans = []
    for i in range(n):
        seen = 0
        tallest_between = 0
        for j in range(i + 1, n):
            if tallest_between < min(h[i], h[j]):
                seen += 1
            tallest_between = max(tallest_between, h[j])
        ans.append(seen)
    out.append(" ".join(map(str, ans)))
print("\n".join(out))
