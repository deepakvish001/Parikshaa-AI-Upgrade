import sys


def refuse(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
right = open(sys.argv[2]).read().split()
mine = open(sys.argv[3]).read().split()
if len(mine) != len(right):
    refuse("expected %d answers, got %d" % (len(right), len(mine)))
at, done = 1, 0
for case in range(1, int(data[0]) + 1):
    n, d, K, m = [int(v) for v in data[at:at + 4]]
    at += 4 + n * (d + 1) + m * d
    names = set(str(k) for k in range(1, K + 1))
    same = 0
    for a, b in zip(right[done:done + m], mine[done:done + m]):
        if b not in names:
            refuse("case %d: an answer is not a whole number from 1 to %d" % (case, K))
        same += a == b
    done += m
    if same * 10 < m * 9:
        refuse("case %d: %d of %d answers agree, the bar is 90%%" % (case, same, m))
sys.exit(0)
