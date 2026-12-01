import sys

# Plainly correct, no prefix array: a full lap brings the sum of all values, so add that once per lap,
# then walk the last partial lap stall by stall. O(n) per query.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
total = sum(v)
out = []
for j in range(q):
    s, k = int(data[2 + n + 2 * j]), int(data[3 + n + 2 * j])
    answer = (k // n) * total
    stall = s
    for _ in range(k % n):
        answer += v[stall - 1]
        stall = stall + 1 if stall < n else 1
    out.append(answer)
print("\n".join(map(str, out)))
