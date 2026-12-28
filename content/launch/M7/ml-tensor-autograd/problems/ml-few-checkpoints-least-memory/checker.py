import sys


def no(text):
    print(text)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
want = open(sys.argv[2]).read().split("\n")
got = [x.split() for x in open(sys.argv[3]).read().split("\n")]
while got and not got[-1]:
    got.pop()
t = data[0]
if len(got) != 2 * t:
    no("expected two lines for every case")
at = 1
for c in range(t):
    n = data[at]
    sizes = data[at + 1:at + 1 + n]
    at += n + 1
    try:
        peak, again = [int(x) for x in got[2 * c]]
        kept = [int(x) for x in got[2 * c + 1]]
    except ValueError:
        no("case %d: two whole numbers, then the kept sheets" % (c + 1))
    if not kept or kept[0] != 0 or kept[-1] >= n or any(a >= b for a, b in zip(kept, kept[1:])):
        no("case %d: the kept sheets must rise, start with 0 and stay below n" % (c + 1))
    chosen = set(kept)
    load = stretch = real = 0
    for i in range(n):
        if i in chosen:
            load += sizes[i]
            stretch = 0
        else:
            stretch += sizes[i]
        real = max(real, load + stretch)
    if real != peak:
        no("case %d: this choice does not have the printed peak" % (c + 1))
    if again != kept[-1] + 1 - len(kept):
        no("case %d: wrong number of sheets made again" % (c + 1))
    best = int(want[2 * c].split()[0])
    if peak > best:
        no("case %d: a smaller peak is possible" % (c + 1))
    if peak < best:
        no("case %d: better than the reference, please report" % (c + 1))
sys.exit(0)
