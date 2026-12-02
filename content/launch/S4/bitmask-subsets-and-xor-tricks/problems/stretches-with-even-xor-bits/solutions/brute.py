import sys

# Plainly correct: for every query, try every start, extend with a running XOR, and look at
# the number of 1 bits of that XOR.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    even = odd = 0
    for x in range(l, r + 1):
        cur = 0
        for y in range(x, r + 1):
            cur ^= a[y]
            if bin(cur).count("1") % 2 == 0:
                even += 1
            else:
                odd += 1
    out.append(f"{even} {odd}")
print("\n".join(out))
