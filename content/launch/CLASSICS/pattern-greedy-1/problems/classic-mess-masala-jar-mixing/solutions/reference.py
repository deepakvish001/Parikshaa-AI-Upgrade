import sys


def can_reach(jars, target):
    x, y, z = target
    a = b = c = 0
    for jar in jars:
        p, q, r = jar
        if p <= x and q <= y and r <= z:  # viz: jar
            a = max(a, p)
            b = max(b, q)
            c = max(c, r)
    return a == x and b == y and c == z


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    target = tuple(data[1:4])
    jars = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(n)]
    print("YES" if can_reach(jars, target) else "NO")


main()
