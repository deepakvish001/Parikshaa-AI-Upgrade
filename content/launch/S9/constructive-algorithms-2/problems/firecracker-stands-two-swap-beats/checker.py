import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n = data[0]
    row = [0] + data[1:]
    want = int(open(sys.argv[2]).read().split()[0])
    try:
        out = list(map(int, open(sys.argv[3]).read().split()))
    except ValueError:
        fail("output has a token that is not a number")
    if not out:
        fail("empty output")
    if out[0] != want:
        fail("not the smallest number of beats" if out[0] > want else "wrong number of beats")
    at = 1
    for _ in range(out[0]):
        if at >= len(out):
            fail("a beat is missing")
        q = out[at]
        at += 1
        if not 1 <= q <= n // 2 or at + 2 * q > len(out):
            fail("bad number of pairs")
        used = set()
        for k in range(q):
            i, j = out[at + 2 * k], out[at + 2 * k + 1]
            if not (1 <= i <= n and 1 <= j <= n) or i == j or i in used or j in used:
                fail("bad pair, or a stand used twice in one beat")
            used.add(i)
            used.add(j)
            row[i], row[j] = row[j], row[i]
        at += 2 * q
    if at != len(out):
        fail("extra tokens")
    if row != list(range(n + 1)):
        fail("some rocket is not home")


main()
