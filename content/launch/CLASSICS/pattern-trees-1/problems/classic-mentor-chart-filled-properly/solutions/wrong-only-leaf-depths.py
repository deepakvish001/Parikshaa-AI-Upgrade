import sys


def is_complete(n, left, right):
    # left[i] and right[i] are the juniors of student i, 0 for none. Return True or False.
    queue = [1]
    depth = [0] * (n + 1)
    leaves = []
    for node in queue:
        l, r = left[node], right[node]
        if r and not l:
            return False
        if not l:
            leaves.append(depth[node])
        for c in (l, r):
            if c:
                depth[c] = depth[node] + 1
                queue.append(c)
    return max(leaves) - min(leaves) <= 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print("YES" if is_complete(n, left, right) else "NO")


main()
