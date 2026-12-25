import sys


def can_reach(jars, target):
    x, y, z = target
    good = [j for j in jars if j[0] <= x and j[1] <= y and j[2] <= z]
    count = len(good)
    for i in range(count):
        for j in range(i, count):
            for k in range(j, count):
                u, v, w = good[i], good[j], good[k]
                if max(u[0], v[0], w[0]) == x and max(u[1], v[1], w[1]) == y and max(u[2], v[2], w[2]) == z:
                    return True
    return False


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    target = tuple(data[1:4])
    jars = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(n)]
    print("YES" if can_reach(jars, target) else "NO")


main()
