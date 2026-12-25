import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n = data[0]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if not out or out[0] not in ("YES", "NO"):
        fail("the first word must be YES or NO")
    if out[0] != want[0]:
        fail(f"expected {want[0]}")
    if out[0] == "NO":
        if len(out) != 1:
            fail("extra tokens after NO")
        return
    if len(out) != n + 1:
        fail("expected n values")
    try:
        x = list(map(int, out[1:]))
    except ValueError:
        fail("a value is not a number")
    for i in range(n):
        if data[1 + i] + x[i - 1] + x[i] != data[1 + n + i]:
            fail(f"plate {i + 1} ends with the wrong count")
    mine = sum(map(abs, x))
    best = sum(abs(int(v)) for v in want[1:])
    if mine > best:
        fail("more effort than needed")
    if mine < best:
        fail("less effort than the reference: the reference is wrong")


main()
