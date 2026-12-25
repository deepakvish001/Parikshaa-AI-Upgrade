import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n, m = data[0], data[1]
    need = data[2:2 + n]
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
    if len(out) != 1 + m:
        fail("expected m poles")
    got = [0] * n
    for j in range(m):
        try:
            pole = int(out[1 + j])
        except ValueError:
            fail("a pole is not a number")
        if pole not in (data[2 + n + 2 * j], data[3 + n + 2 * j]):
            fail(f"rope {j + 1}: that pole is not one of its ends")
        got[pole - 1] ^= 1
    if got != need:
        fail("some wish does not hold")


main()
