import sys


def no(why):
    print(why)
    sys.exit(1)


n, s = map(int, open(sys.argv[1]).read().split())
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if len(out) != 2:
    no("expected a number and a string")
if out[0] != exp[0]:
    no("the difference is not the smallest")
side = out[1]
if len(side) != n or set(side) - {"L", "R"}:
    no("the string must have n letters L or R")
diff = sum(s + i if c == "L" else -(s + i) for i, c in enumerate(side))
if abs(diff) != int(exp[0]):
    no("the pans do not have that difference")
