import sys

# Plainly correct: AND the day numbers l, l + 1, ..., r one by one. Once the AND is 0 it stays 0,
# so the walk stops there. Only fit for the small tests: a long range with a nonzero AND takes forever.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for k in range(q):
    l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    acc = l
    x = l + 1
    while x <= r and acc != 0:
        acc &= x
        x += 1
    out.append(acc)
print("\n".join(map(str, out)))
