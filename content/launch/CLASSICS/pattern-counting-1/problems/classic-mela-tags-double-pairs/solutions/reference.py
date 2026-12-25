import sys


def can_pair_all(tags):
    left = {}
    for x in tags:
        left[x] = left.get(x, 0) + 1
    order = sorted(tags, key=abs)
    for i, x in enumerate(order):
        if left[x] == 0:  # viz: look
            continue
        left[x] -= 1
        if left.get(2 * x, 0) == 0:
            return False
        left[2 * x] -= 1
    return True


def main():
    data = sys.stdin.read().split()
    print("YES" if can_pair_all([int(x) for x in data[1:]]) else "NO")


main()
