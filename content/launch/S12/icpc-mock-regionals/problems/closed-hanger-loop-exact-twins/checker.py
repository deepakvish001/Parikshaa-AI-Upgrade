import sys
from collections import Counter


def fail(why):
    print(why)
    sys.exit(1)


def main():
    given = open(sys.argv[1]).read().split()
    expected = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    m, k = int(given[0]), int(given[1])
    c = [int(x) for x in given[2:2 + m]]
    total = sum(c)
    if expected == ["-1"]:
        if got != ["-1"]:
            fail("no loop exists, expected -1")
        return
    if got == ["-1"]:
        fail("a loop exists but -1 was printed")
    if len(got) != total:
        fail("wrong number of colours")
    try:
        loop = [int(x) for x in got]
    except ValueError:
        fail("not an integer")
    have = Counter(loop)
    if any(x < 1 or x > m for x in have) or any(have[i + 1] != c[i] for i in range(m)):
        fail("colour counts do not match")
    twins = sum(loop[i] == loop[i - 1] for i in range(total))
    if twins != k:
        fail("the loop has %d twins, not %d" % (twins, k))


main()
