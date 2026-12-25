import sys


def no(why):
    print(why)
    sys.exit(1)


n, k, total = map(int, open(sys.argv[1]).read().split())
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if exp == ["-1"]:
    if out != ["-1"]:
        no("expected -1")
    sys.exit(0)
if len(out) != n + 1:
    no("wrong number of values")
try:
    top = int(out[0])
    w = [int(x) for x in out[1:]]
except ValueError:
    no("not an integer")
if top != int(exp[0]) or max(w) != top:
    no("the heaviest weight is not the smallest possible")
if min(w) < 0 or sum(w) != total:
    no("negative weight or wrong total")
have = set(w)
low = 0
while low in have:
    low += 1
if low != k:
    no("the smallest missing weight is not k")
