import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    got = open(sys.argv[3]).read().split()
    n, m = data[0], data[1]
    if len(got) != 1 or len(got[0]) != m or set(got[0]) - {"<", ">"}:
        fail("expected one string of m characters > or <")
    diff = [0] * (n + 1)
    for i, c in enumerate(got[0]):
        u, v = data[2 + 2 * i], data[3 + 2 * i]
        if c == "<":
            u, v = v, u
        diff[u] += 1
        diff[v] -= 1
    for door in range(1, n + 1):
        if abs(diff[door]) > 1:
            fail("door %d has out minus in equal to %d" % (door, diff[door]))


main()
