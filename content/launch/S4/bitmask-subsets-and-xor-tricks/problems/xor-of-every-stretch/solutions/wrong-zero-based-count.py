import sys

# Wrong: uses the 1-based count i * (n - i + 1) with a 0-based index i = 0..n-1, so every
# tiffin gets the count of its left neighbour's formula and the wrong ones are kept.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    s1 = 0
    allx = 0
    for i in range(n):
        if (i * (n - i + 1)) % 2 == 1:
            s1 ^= a[i]
        allx ^= a[i]
    s2 = allx if (n - 1) % 2 == 1 else 0
    out.append(f"{s1} {s2}")
print("\n".join(out))
