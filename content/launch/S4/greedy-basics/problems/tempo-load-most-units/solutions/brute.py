import sys

# Plainly correct for small counts: write down the kilos of every single crate, sort them
# from heaviest to lightest, and load the first cap crates (or all, if fewer).
data = sys.stdin.read().split()
m, cap = int(data[0]), int(data[1])
crates = []
for i in range(m):
    c, u = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    crates.extend([u] * c)
crates.sort(reverse=True)
print(sum(crates[:cap]))
