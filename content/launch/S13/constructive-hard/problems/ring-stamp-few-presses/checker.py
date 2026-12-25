import sys


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
m, n, limit = data[:3]
p = data[3:]
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if not out:
    no("the output is empty")
q, turns = out[0], out[1:]
if not 1 <= q <= limit:
    no(f"the number of presses must be from 1 to {limit}")
if len(turns) != q:
    no(f"expected {q} turns, got {len(turns)}")
if min(turns) < 0 or max(turns) >= m:
    no("a turn is out of range")
done = bytearray(2 * m)
for t in set(turns):
    for tooth in p:
        done[tooth + t] = 1
for peg in range(m):
    if not done[peg] and not done[peg + m]:
        no(f"peg {peg} is not coloured")
