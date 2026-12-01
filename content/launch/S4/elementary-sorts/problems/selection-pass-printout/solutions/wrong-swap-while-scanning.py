import sys

# Bug: swaps at once every time a lighter jar is found during the scan, instead of remembering the lightest place
# and swapping once at the end of the pass. The final shelf is sorted, but the lines in between are different.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lines = []
for i in range(n - 1):
    for j in range(i + 1, n):
        if a[j] < a[i]:
            a[i], a[j] = a[j], a[i]
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
