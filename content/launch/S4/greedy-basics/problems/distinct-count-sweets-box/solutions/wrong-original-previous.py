import sys

# Compares each kind with the ORIGINAL count of the kind before it, not with what that kind kept.
# On 4 4 4 the second kind keeps 3, but the third is also allowed 4 - 1 = 3, so 2 kinds end at 3.
data = sys.stdin.read().split()
n = int(data[0])
c = sorted((int(x) for x in data[1:1 + n]), reverse=True)
removed = 0
for i in range(1, n):
    allowed = max(0, c[i - 1] - 1)
    if c[i] > allowed:
        removed += c[i] - allowed
print(removed)
