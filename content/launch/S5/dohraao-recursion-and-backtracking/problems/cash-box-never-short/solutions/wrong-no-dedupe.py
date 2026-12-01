import sys

sys.setrecursionlimit(10000)

# Wrong: it builds orders of the entries by position, so two equal amounts swapped
# are counted as two orders, though the list of amounts is the same.
data = sys.stdin.read().split()
n, c = int(data[0]), int(data[1])
a = sorted(int(v) for v in data[2:2 + n])
used = [False] * n
path = []
first = []
count = 0


def build(balance):
    global count
    if len(path) == n:
        count += 1
        if not first:
            first.extend(path)
        return
    for i in range(n):
        if used[i] or balance + a[i] < 0:
            continue
        used[i] = True
        path.append(a[i])
        build(balance + a[i])
        path.pop()
        used[i] = False


build(c)
print(count)
if count:
    print(" ".join(map(str, first)))
