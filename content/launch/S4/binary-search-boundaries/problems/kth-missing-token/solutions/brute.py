import sys

# Plainly correct: for each k, walk the used numbers from the left and count the free numbers before
# each one; the first used number with at least k free numbers before it tells where the answer is.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
out = []
for j in range(q):
    k = int(data[2 + n + j])
    used_before = n
    for i in range(n):
        if a[i] - i - 1 >= k:
            used_before = i
            break
    out.append(k + used_before)
print("\n".join(map(str, out)))
