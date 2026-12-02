import sys

# Plainly correct: for each question, count the categories of the entries l..r one by one,
# then take the largest count, the smaller category on a tie.
NAMES = ["misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"]
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] + [int(x) for x in data[2:2 + n]]
out = []
for t in range(q):
    l, r = int(data[2 + n + 2 * t]), int(data[3 + n + 2 * t])
    cnt = [0] * 7
    for i in range(l, r + 1):
        cnt[a[i]] += 1
    best = max(range(1, 7), key=lambda k: (cnt[k], -k))
    out.append(f"{NAMES[best - 1]} {cnt[best]}")
print("\n".join(out))
