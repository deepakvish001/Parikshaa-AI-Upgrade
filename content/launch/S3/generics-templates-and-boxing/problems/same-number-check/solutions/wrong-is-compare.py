import sys

# Bug: "is" asks "same object?", not "same value?". CPython reuses one object
# only for small ints (-5..256), so 100 100 prints YES but -129 -129 prints NO.
data = sys.stdin.read().split()
n = int(data[0])
lines = []
for i in range(n):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    lines.append("YES" if a is b else "NO")
print("\n".join(lines))
