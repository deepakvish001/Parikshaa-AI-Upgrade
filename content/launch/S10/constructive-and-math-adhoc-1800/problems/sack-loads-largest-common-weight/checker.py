import sys


def no(why):
    print(why)
    sys.exit(1)


w, k, lo, hi = map(int, open(sys.argv[1]).read().split())
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if exp == ["-1"]:
    if out != ["-1"]:
        no("expected -1")
    sys.exit(0)
if len(out) != k + 1:
    no("wrong number of values")
try:
    g = int(out[0])
    a = [int(x) for x in out[1:]]
except ValueError:
    no("not an integer")
if g != int(exp[0]):
    no("g is not the largest possible")
if any(x < lo or x > hi or x % g for x in a):
    no("a sack breaks the limits or is not a multiple of g")
if sum(a) != w:
    no("the weights do not add up to w")
