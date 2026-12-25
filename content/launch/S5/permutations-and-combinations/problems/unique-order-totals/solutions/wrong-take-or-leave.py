# Wrong (too slow): take or leave each item and remove repeated orders with a set. Leaving
# one item still tries its equal copies, so the same order is built over and over.
def build(a, i, left, cur, out):
    if left == 0:
        out.add(tuple(cur))
        return
    if i == len(a) or a[i] > left:
        return
    cur.append(a[i])
    build(a, i + 1, left - a[i], cur, out)
    cur.pop()
    build(a, i + 1, left, cur, out)


n, k = map(int, input().split())
a = sorted(map(int, input().split()))
out = set()
build(a, 0, k, [], out)
for order in sorted(out):
    print(*order)
print(len(out))
