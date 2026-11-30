import sys

# Plainly correct: for every question, XOR the codes of lockers l..r one by one.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    key = 0
    for j in range(l, r + 1):
        key ^= a[j - 1]
    out.append(str(key))
print("\n".join(out))
