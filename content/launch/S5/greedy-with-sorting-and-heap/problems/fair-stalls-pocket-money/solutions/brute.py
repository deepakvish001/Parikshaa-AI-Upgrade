import sys

# Brute force: try every set of stalls (2^n sets). For a set, walk the stalls in order and check
# that the money never drops below 0. Keep the largest valid set. Fine for n <= 14 or so.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    best = 0
    for mask in range(1 << n):
        money = m
        count = 0
        ok = True
        for i in range(n):
            if mask >> i & 1:
                money += a[i]
                count += 1
                if money < 0:
                    ok = False
                    break
        if ok and count > best:
            best = count
    out.append(str(best))
print("\n".join(out))
