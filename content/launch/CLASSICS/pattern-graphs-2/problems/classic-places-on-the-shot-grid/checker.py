import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    given = open(sys.argv[1]).read().split()
    expected = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    k, r, c = int(given[0]), int(given[1]), int(given[2])
    nums = [int(x) for x in given[3:]]
    if expected == ["-1"]:
        if out != ["-1"]:
            fail("the rules cannot be satisfied, so the answer is -1")
        return
    if out == ["-1"]:
        fail("a valid grid exists, but the output says -1")
    if len(out) != k * k:
        fail("the grid must have k lines of k numbers")
    row = [-1] * (k + 1)
    col = [-1] * (k + 1)
    for at, word in enumerate(out):
        if not word.isdigit() or len(word) > 4 or int(word) > k:
            fail("every cell must hold a number from 0 to k")
        x = int(word)
        if x:
            if row[x] >= 0:
                fail("actor %d stands in two cells" % x)
            row[x], col[x] = divmod(at, k)
    for x in range(1, k + 1):
        if row[x] < 0:
            fail("actor %d is missing" % x)
    for i in range(r + c):
        a, b = nums[2 * i], nums[2 * i + 1]
        place = row if i < r else col
        if not place[a] < place[b]:
            fail("the rule %d %d is broken" % (a, b))


main()
