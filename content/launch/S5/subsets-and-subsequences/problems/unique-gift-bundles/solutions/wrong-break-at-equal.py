import sys

sys.setrecursionlimit(10000)


# Wrong: breaks when a[i] >= left instead of a[i] > left. An item whose price is exactly
# the amount left would finish a bundle, but the loop stops before taking it, so every
# bundle is lost and the program prints only 0.
def build_bundles(a, start, left, cur, out):
    if left == 0:
        out.append(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue
        if a[i] >= left:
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
