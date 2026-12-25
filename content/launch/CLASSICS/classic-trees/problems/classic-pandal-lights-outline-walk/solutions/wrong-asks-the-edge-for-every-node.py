import sys


def tree_outline(val, left, right):
    # Lists use places 1..n. Return the lamp numbers on the outline.
    def leaf(v):
        return not left[v] and not right[v]

    wire = [val[1]]
    if leaf(1):
        return wire
    order = [1]
    for u in order:
        order += [c for c in (left[u], right[u]) if c]
    for u in order:
        v = left[1]
        while v and not leaf(v):
            if v == u:
                wire.append(val[u])
                break
            v = left[v] or right[v]
    stack = [1]
    while stack:
        v = stack.pop()
        if leaf(v):
            wire.append(val[v])  # viz: leaf
            continue
        if right[v]:
            stack.append(right[v])
        if left[v]:
            stack.append(left[v])
    side = []
    v = right[1]
    while v and not leaf(v):
        side.append(val[v])  # viz: right
        v = right[v] or left[v]
    return wire + side[::-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    val = [0] + data[1::3]
    left = [0] + data[2::3]
    right = [0] + data[3::3]
    print(*tree_outline(val, left, right))


main()
