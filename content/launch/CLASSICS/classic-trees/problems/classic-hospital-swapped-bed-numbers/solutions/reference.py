import sys


def repair_tree(n, val, left, right):
    # Nodes 1..n, root 1, 0 means no child. Exchange the two wrong numbers in val.
    stack, x = [], 1
    prev = first = second = 0
    while stack or x:
        while x:
            stack.append(x)
            x = left[x]
        x = stack.pop()  # viz: visit
        if prev and val[prev] > val[x]:
            if not first:
                first = prev
            second = x  # viz: drop
        prev = x
        x = right[x]
    val[first], val[second] = val[second], val[first]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    val, left, right = [0] + d[1::3], [0] + d[2::3], [0] + d[3::3]
    before = val[:]
    repair_tree(n, val, left, right)
    print(*sorted(val[i] for i in range(n + 1) if val[i] != before[i]))


main()
