# Wrong: collects the orders in a set and sorts the finished lines as text, so "10" comes
# before "2".
def build(a, start, left, cur, out):
    if left == 0:
        out.add(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue
        if a[i] > left:
            break
        cur.append(a[i])
        build(a, i + 1, left - a[i], cur, out)
        cur.pop()


n, k = map(int, input().split())
a = sorted(map(int, input().split()))
out = set()
build(a, 0, k, [], out)
for line in sorted(out):
    print(line)
print(len(out))
