import sys

# Mistake: keeps a[i] when it differs from the NEXT number, a[i + 1]. That keeps the last copy of
# every run except the final run: the loop stops at n - 2, so the last number is never kept.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
k = 0
for i in range(n - 1):
    if a[i] != a[i + 1]:
        a[k] = a[i]
        k += 1
print(k)
print(" ".join(map(str, a[:k])))
