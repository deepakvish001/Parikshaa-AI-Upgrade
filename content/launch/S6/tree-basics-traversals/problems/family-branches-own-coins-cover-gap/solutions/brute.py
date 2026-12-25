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
    def total(start):
        coins, todo = 0, [start] if start != -1 else []
        while todo:
            u = todo.pop()
            coins += val[u]
            todo += [c for c in (left[u], right[u]) if c != -1]
        return coins

    print(sum(1 for i in range(len(val)) if -val[i] <= total(left[i]) - total(right[i]) <= val[i]))


main()
