import sys


def events(left, right):
    # (node, 0) before its left side, (node, 1) between the sides, (node, 2) after both
    stack = [(0, 0)]
    while stack:
        node, stage = stack.pop()
        yield node, stage
        if stage < 2:
            stack.append((node, stage + 1))
            child = left[node] if stage == 0 else right[node]
            if child != -1:
                stack.append((child, 0))


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(x) for x in data[1:m + 1]]
    rest = [int(x) for x in data[m + 1:]]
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
    parent = [-1] * len(val)
    by_left = [0] * len(val)
    for i in range(len(val)):
        for child, is_left in ((left[i], 1), (right[i], 0)):
            if child != -1:
                parent[child] = i
                by_left[child] = is_left
    total = 0
    for i in range(len(val)):
        if left[i] == -1 and right[i] == -1:
            at = i
            while at != -1:
                total += val[i] * by_left[at]
                at = parent[at]
    print(total)


main()
