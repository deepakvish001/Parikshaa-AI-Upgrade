import sys

s = open(sys.argv[1]).read().split()[0]
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()


def fail(why):
    print(why)
    sys.exit(1)


if len(got) != 1:
    fail("print exactly one integer")
g = got[0]
if not g.lstrip("-").isdigit() or len(g) > 12:
    fail("not an integer")
g = int(g)
w = int(want[0])
if w <= 0:
    if g != w:
        fail("wrong answer")
else:
    if not 1 <= g <= len(s):
        fail("card number out of range or wrong")
    t = s[:g - 1] + s[g:]
    if t != t[::-1]:
        fail("removing this card does not work")
