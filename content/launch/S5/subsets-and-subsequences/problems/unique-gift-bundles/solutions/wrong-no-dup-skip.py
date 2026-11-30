import sys

sys.setrecursionlimit(10000)


# Wrong: sorts, but has no "i > start and a[i] == a[i - 1]" skip. Two items with the same
# price both start the same subtree, so the same bundle is printed more than once and
# the count is too big.
def build_bundles(a, start, left, cur, out):
    if left == 0:
        out.append(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if a[i] > left:
            break
        cur.append(a[i])
        build_bundles(a, i + 1, left - a[i], cur, out)
        cur.pop()


data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = sorted(int(x) for x in data[2:2 + n])
lines = []
build_bundles(a, 0, k, [], lines)
lines.append(str(len(lines)))
print("\n".join(lines))
