import sys


def is_complete(n, left, right):
    # left[i] and right[i] are the juniors of student i, 0 for none. Return True or False.
    queue = [1]
    gap = False
    for node in queue:
        l, r = left[node], right[node]
        if (r and not l) or (gap and (l or r)):
            return False
        if l and not r:
            gap = True
        queue.extend(c for c in (l, r) if c)
    return True


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print("YES" if is_complete(n, left, right) else "NO")


main()
