import sys


def go(left, last):
    if left == 0:
        return 1
    total = 0
    for s in (1, 2, 3):
        if s != last and s <= left:
            total += go(left - s, s)
    return total


print(go(int(sys.stdin.read()), 0) % 1000000007)
