import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n, D, d = data[0], data[1], data[2:]
    got = open(sys.argv[3]).read().split()
    want = open(sys.argv[2]).read().split()
    if not got or got[0] not in ("YES", "NO"):
        fail("the output must start with YES or NO")
    if got[0] == "NO":
        if len(got) != 1:
            fail("extra output after NO")
        if want[0] != "NO":
            fail("a network exists")
        return
    if len(got) != 1 + 2 * (n - 1) or not all(x.isdigit() for x in got[1:]):
        fail("expected n-1 cables")
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = int(got[1 + 2 * i]), int(got[2 + 2 * i])
        if not (1 <= a <= n and 1 <= b <= n) or a == b:
            fail("bad cable")
        near[a].append(b)
        near[b].append(a)
    for v in range(1, n + 1):
        if len(near[v]) != d[v - 1]:
            fail(f"lighthouse {v} has a wrong number of cables")

    def sweep(s):
        far = [-1] * (n + 1)
        far[s] = 0
        order = [s]
        for a in order:
            for b in near[a]:
                if far[b] < 0:
                    far[b] = far[a] + 1
                    order.append(b)
        return order, far

    order, far = sweep(1)
    if len(order) != n:
        fail("not connected")
    order, far = sweep(order[-1])
    if far[order[-1]] != D:
        fail(f"the longest path has {far[order[-1]]} cables, not {D}")
    if want[0] == "NO":
        fail("the reference says NO but this network fits")


main()
