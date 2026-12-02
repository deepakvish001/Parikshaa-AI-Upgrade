import sys

# Mistake: reverses the roll numbers, n n-1 ... 1, thinking "reversed means moved". For odd n
# the middle student (n + 1) / 2 stays in place and checks their own copy.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n = int(data[c])
    if n == 1:
        out.append("-1")
    else:
        out.append(" ".join(str(n + 1 - i) for i in range(1, n + 1)))
print("\n".join(out))
