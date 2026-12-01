import sys

# The simplest idea: XOR the block and XOR everything else, from scratch, for every question.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:n + 1]]
q = int(data[n + 1])
out = []
for k in range(q):
    l, r = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
    inside = rest = 0
    for i in range(1, n + 1):
        if l <= i <= r:
            inside ^= a[i - 1]
        else:
            rest ^= a[i - 1]
    out.append(f"{inside} {rest}")
print("\n".join(out))
