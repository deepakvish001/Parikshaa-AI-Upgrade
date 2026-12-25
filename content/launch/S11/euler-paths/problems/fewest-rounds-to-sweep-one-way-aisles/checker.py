import sys

def reject(why):
    print(why)
    sys.exit(1)

data = open(sys.argv[1]).read().split()
want = int(open(sys.argv[2]).read().split()[0])
try:
    got = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    reject("not a number")
m = int(data[1])
ends = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
if not got or got[0] != want:
    reject("wrong number of rounds")
pos, used = 1, set()
for _ in range(want):
    if pos >= len(got) or got[pos] < 1 or pos + got[pos] >= len(got):
        reject("a round is empty or cut short")
    walk = got[pos + 1:pos + 1 + got[pos]]
    pos += got[pos] + 1
    last = None
    for i in walk:
        if i < 1 or i > m or i in used:
            reject("aisle out of range or swept twice")
        used.add(i)
        if last is not None and ends[i - 1][0] != last:
            reject("a round jumps between doors")
        last = ends[i - 1][1]
if pos != len(got):
    reject("extra output")
if len(used) != m:
    reject("an aisle is not swept")
