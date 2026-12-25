import sys


def is_complete(n, left, right):
    # left[i] and right[i] are the juniors of student i, 0 for none. Return True or False.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print("YES" if is_complete(n, left, right) else "NO")


main()
