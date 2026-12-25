import sys


def read_tree(data, pos):
    # returns the values and child numbers of one tree; -1 means no child
    m = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + m]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m:
                if a[at] != -1:
                    side[i] = len(val)
                    val.append(a[at])
                    left.append(-1)
                    right.append(-1)
                at += 1
        i += 1
    return val, left, right, pos + 1 + m


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    near = [[] for _ in val]
    for i in range(len(val)):
        for child in (left[i], right[i]):
            if child != -1:
                near[i].append(child)
                near[child].append(i)
    best = 0
    for start in range(len(val)):
        seen, layer, far = {start}, [start], -1
        while layer:
            far += 1
            nxt = [j for i in layer for j in near[i] if j not in seen]
            seen.update(nxt)
            layer = nxt
        best = max(best, far)
    print(best)


sys.setrecursionlimit(30000)
main()
