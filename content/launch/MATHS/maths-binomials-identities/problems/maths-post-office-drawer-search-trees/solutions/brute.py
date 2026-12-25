import sys


def trees(lo, hi):
    if lo > hi:
        return [None]
    out = []
    for root in range(lo, hi + 1):
        for left in trees(lo, root - 1):
            for right in trees(root + 1, hi):
                out.append((root, left, right))
    return out


def opened(tree, x):
    seen = []
    while tree:
        seen.append(tree[0])
        if tree[0] == x:
            break
        tree = tree[1] if x < tree[0] else tree[2]
    return seen


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, path = data[0], data[2:]
    print(sum(1 for t in trees(1, n) if opened(t, path[-1]) == path) % 1000000007)


main()
