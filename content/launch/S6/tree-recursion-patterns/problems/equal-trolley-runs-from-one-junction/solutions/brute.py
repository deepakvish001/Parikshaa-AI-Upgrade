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

    def depths(start):
        found, layer, d = set(), [start] if start != -1 else [], 1
        while layer:
            found.add(d)
            layer = [c for i in layer for c in (left[i], right[i]) if c != -1]
            d += 1
        return found

    best = 0
    for i in range(len(val)):
        for d in depths(left[i]) & depths(right[i]):
            best = max(best, 2 * d)
    print(best)


sys.setrecursionlimit(30000)
main()
