import sys


def no(why):
    print(why)
    sys.exit(1)


n, s = map(int, open(sys.argv[1]).read().split())
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if want == ["-1"]:
    if got != ["-1"]:
        no("there is no answer, expected -1")
    sys.exit(0)
if len(got) != n:
    no("wrong count of numbers")
try:
    p = [int(x) for x in got]
except ValueError:
    no("not a number")
if sorted(p) != list(range(1, n + 1)):
    no("not one athlete per lane")
if sum(abs(x - i - 1) for i, x in enumerate(p)) != s:
    no("total walking is not s")
