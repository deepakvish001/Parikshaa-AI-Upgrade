import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:]]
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
    if len(out) < 2 or not out[1].isdigit() or len(out[1]) > 6:
        fail("the number of bundles is missing")
    b = int(out[1])
    if b > n:
        fail("more than n bundles")
    if len(out) != 2 + 3 * b:
        fail("expected u v t for each bundle")
    got = [0] * n
    chords = []
    for k in range(b):
        part = out[2 + 3 * k:5 + 3 * k]
        if not all(x.isdigit() and len(x) <= 10 for x in part):
            fail("not a number")
        u, v, t = map(int, part)
        if not (1 <= u <= n and 1 <= v <= n) or u == v or t < 1:
            fail("bad bundle")
        got[u - 1] += t
        got[v - 1] += t
        chords.append((min(u, v), -max(u, v)))
    if got != d:
        fail("some pole does not get its count")
    chords.sort()
    stack = []
    for a, minus in chords:
        c = -minus
        while stack and stack[-1][1] <= a:
            stack.pop()
        if stack and stack[-1][0] < a and c > stack[-1][1]:
            fail("two strings cross")
        stack.append((a, c))


main()
