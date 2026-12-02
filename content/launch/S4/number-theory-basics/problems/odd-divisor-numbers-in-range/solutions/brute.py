import sys

# Plainly correct: the numbers with an odd number of divisors are the perfect squares, so walk
# s = 1, 2, 3, ... while s * s <= r and count the squares that are >= l. Exact, but about
# sqrt(r) steps per query, so it is run only on tests with r up to about 10^12.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    c, s = 0, 1
    while s * s <= r:
        if s * s >= l:
            c += 1
        s += 1
    out.append(c)
print("\n".join(map(str, out)))
