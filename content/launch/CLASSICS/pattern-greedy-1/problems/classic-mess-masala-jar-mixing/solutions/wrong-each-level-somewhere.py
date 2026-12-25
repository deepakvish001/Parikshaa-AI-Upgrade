import sys


def can_reach(jars, target):
    x, y, z = target
    a = b = c = 0
    return any(j[0] == x for j in jars) and any(j[1] == y for j in jars) and any(j[2] == z for j in jars)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    target = tuple(data[1:4])
    jars = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(n)]
    print("YES" if can_reach(jars, target) else "NO")


main()
