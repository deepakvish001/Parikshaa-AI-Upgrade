import sys

# Wrong: answers "find v" with v ^ (v >> 1) too, as if the Gray step undid itself. It does not.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
out = []
for k in range(q):
    val = int(data[3 + 2 * k])
    out.append(val ^ (val >> 1))
print("\n".join(map(str, out)))
