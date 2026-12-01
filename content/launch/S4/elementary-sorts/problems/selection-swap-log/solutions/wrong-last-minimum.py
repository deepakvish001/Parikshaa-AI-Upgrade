import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
out = []
for i in range(n - 1):
    j = i
    for k in range(i + 1, n):
        if a[k] <= a[j]:  # BUG: <= moves j to the LAST minimum, and swaps equal values for nothing
            j = k
    if j != i:
        a[i], a[j] = a[j], a[i]
        out.append(f"{i + 1} {j + 1}")
out.append(str(len(out)))
print("\n".join(out))
