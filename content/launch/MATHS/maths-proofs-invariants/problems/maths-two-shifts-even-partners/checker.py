import sys


def fail(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n = int(data[0])
rows = data[1:]
out = open(sys.argv[3]).read().split()
if len(out) != 1 or len(out[0]) != n or set(out[0]) - {"0", "1"}:
    fail("expected one word of n characters 0 or 1")
side = out[0]
mask = [int("".join("1" if c == s else "0" for c in side)[::-1], 2) for s in "01"]
for i in range(n):
    if bin(int(rows[i][::-1], 2) & mask[int(side[i])]).count("1") % 2:
        fail(f"sorter {i + 1} has an odd number of partners in his shift")
