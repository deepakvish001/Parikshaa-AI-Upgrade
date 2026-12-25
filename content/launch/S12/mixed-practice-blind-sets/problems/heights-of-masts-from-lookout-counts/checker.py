import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:]]
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if want == ["-1"]:
        if got != ["-1"]:
            fail("the reports are impossible, expected -1")
        return
    if got == ["-1"]:
        fail("printed -1 but heights exist")
    if len(got) != n:
        fail("wrong number of heights")
    try:
        h = [int(x) for x in got]
    except ValueError:
        fail("a height is not an integer")
    if min(h) < 1 or max(h) > 10**9:
        fail("a height is out of range")
    stack = []
    for i in range(n - 1, -1, -1):
        if len(stack) != v[i]:
            fail("boat %d would see %d masts, not %d" % (i + 1, len(stack), v[i]))
        while stack and stack[-1] <= h[i]:
            stack.pop()
        stack.append(h[i])
    best = max(int(x) for x in want)
    if max(h) > best:
        fail("the tallest mast can be lower")
    if max(h) < best:
        fail("better than the reference: the reference is wrong")


main()
