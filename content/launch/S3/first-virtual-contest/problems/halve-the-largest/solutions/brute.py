import sys

# Plainly correct: before every coupon, scan the whole list for the highest price and halve it.
# O(n * k) per test, for the small tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
res = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    for _ in range(k):
        i = a.index(max(a))
        a[i] //= 2
    res.append(str(sum(a)))
print("\n".join(res))
