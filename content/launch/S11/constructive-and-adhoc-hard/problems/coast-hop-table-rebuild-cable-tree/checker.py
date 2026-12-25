import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    k = data[0]
    d = [data[1 + i * k:1 + (i + 1) * k] for i in range(k)]
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if not got or got[0] not in ("YES", "NO"):
        fail("the output must start with YES or NO")
    if got[0] == "NO":
        if len(got) != 1:
            fail("extra output after NO")
        if want[0] != "NO":
            fail("a network exists")
        return
    if not all(x.isdigit() for x in got[1:]) or len(got) < 2:
        fail("numbers expected")
    n = int(got[1])
    if not k <= n <= 70000 or len(got) != 2 + 2 * (n - 1):
        fail("wrong number of towers or cables")
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = int(got[2 + 2 * i]), int(got[3 + 2 * i])
        if not (1 <= a <= n and 1 <= b <= n) or a == b:
            fail("bad cable")
        near[a].append(b)
        near[b].append(a)
    up = [0] * (n + 1)
    up[1] = -1
    order = [1]
    for a in order:
        for b in near[a]:
            if not up[b]:
                up[b] = a
                order.append(b)
    if len(order) != n:
        fail("the cables do not form a tree")
    for v in range(1, n + 1):
        if (v <= k) != (len(near[v]) == 1):
            fail(f"tower {v} has a wrong number of cables")
    path = []
    for x in range(1, k + 1):
        walk = [x]
        while walk[-1] != 1:
            walk.append(up[walk[-1]])
            if len(walk) > 151:
                fail("a path is too long")
        path.append(walk[::-1])
    for x in range(k):
        for y in range(x):
            a, b = path[x], path[y]
            lo, hi = 0, min(len(a), len(b)) - 1
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if a[mid] == b[mid]:
                    lo = mid
                else:
                    hi = mid - 1
            if len(a) + len(b) - 2 - 2 * lo != d[x][y]:
                fail(f"lighthouses {x + 1} and {y + 1} are at a wrong distance")
    if want[0] == "NO":
        fail("the reference says NO but this network fits")


main()
