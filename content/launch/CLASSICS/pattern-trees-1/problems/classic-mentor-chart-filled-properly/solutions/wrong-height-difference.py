import sys


def is_complete(n, left, right):
    # left[i] and right[i] are the juniors of student i, 0 for none. Return True or False.
    queue = [1]
    for node in queue:
        queue.extend(c for c in (left[node], right[node]) if c)
    height = [0] * (n + 1)
    for node in reversed(queue):
        a, b = height[left[node]], height[right[node]]
        if a - b not in (0, 1):
            return False
        height[node] = a + 1
    return True


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print("YES" if is_complete(n, left, right) else "NO")


main()
