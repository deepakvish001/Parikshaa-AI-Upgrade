import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if not out:
        fail("empty output")
    if want[0] == "-1":
        if out != ["-1"]:
            fail("the banner cannot be made, expected -1")
        return
    try:
        m = int(out[0])
    except ValueError:
        fail("the first token is not a number")
    if m == -1:
        fail("the banner can be made")
    if not 1 <= m <= n or len(out) != 1 + 2 * m:
        fail("wrong number of presses or tokens")
    presses = []
    for i in range(m):
        try:
            p = int(out[1 + 2 * i])
        except ValueError:
            fail("a start is not a number")
        c = out[2 + 2 * i]
        if not 1 <= p <= n - k + 1 or len(c) != 1 or not "a" <= c <= "z":
            fail("press out of range")
        presses.append((p - 1, c))
    nxt = list(range(n + 1))

    def find(i):
        while nxt[i] != i:
            nxt[i] = nxt[nxt[i]]
            i = nxt[i]
        return i

    done = 0
    for p, c in reversed(presses):
        i = find(p)
        while i < p + k:
            if s[i] != c:
                fail(f"square {i + 1} gets the wrong colour")
            nxt[i] = i + 1
            done += 1
            i = find(i + 1)
    if done != n:
        fail("some square stays blank")


main()
