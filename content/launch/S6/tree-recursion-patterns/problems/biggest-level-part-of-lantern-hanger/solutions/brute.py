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

    def inside(start):
        found, stack = [], [start]
        while stack:
            i = stack.pop()
            found.append(i)
            stack += [c for c in (left[i], right[i]) if c != -1]
        return found

    drop = [1] * len(val)
    for i in range(len(val) - 1, -1, -1):
        for c in (left[i], right[i]):
            if c != -1:
                drop[i] = max(drop[i], drop[c] + 1)

    def level(i):
        a = drop[left[i]] if left[i] != -1 else 0
        b = drop[right[i]] if right[i] != -1 else 0
        return abs(a - b) <= 1

    best = 0
    for i in range(len(val)):
        part = inside(i)
        if all(level(j) for j in part):
            best = max(best, len(part))
    print(best)


sys.setrecursionlimit(30000)
main()
