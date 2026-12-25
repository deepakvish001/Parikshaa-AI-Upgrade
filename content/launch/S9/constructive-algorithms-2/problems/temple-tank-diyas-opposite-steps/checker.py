import sys

words = open(sys.argv[1]).read().split()
n, m = int(words[0]), int(words[1])
a = [int(x) for x in words[2:2 + m]]
b = [int(x) for x in words[2 + m:2 + 2 * m]]
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()


def no(reason):
    print(reason)
    sys.exit(1)


if got == ["-1"]:
    if expected != ["-1"]:
        no("said -1 but the pattern can be made")
    sys.exit(0)
try:
    nums = [int(x) for x in got]
except ValueError:
    no("not a number")
if len(nums) < 2:
    no("missing counts")
total, c = nums[0], nums[1]
if not 0 <= c <= m or len(nums) != 2 + 3 * c:
    no("wrong number of lines")
spots = a[:]
used = 0
for k in range(c):
    i, j, s = nums[2 + 3 * k:5 + 3 * k]
    if not (1 <= i <= m and 1 <= j <= m) or i == j:
        no("bad diya numbers")
    if not 1 <= s <= 10**18:
        no("bad step count")
    spots[i - 1] += s
    spots[j - 1] -= s
    used += s
if used != total:
    no("the steps of the lines do not add to the number of moves")
if sorted(x % n for x in spots) != sorted(b):
    no("the pattern is not made")
if expected == ["-1"]:
    no("a valid plan where the reference found none")
if total > int(expected[0]):
    no("more moves than needed")
if total < int(expected[0]):
    no("fewer moves than the reference")
