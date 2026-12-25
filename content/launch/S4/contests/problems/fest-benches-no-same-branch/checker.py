import sys


def no(why):
    print(why)
    sys.exit(1)


given = open(sys.argv[1]).read().split()
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, k = int(given[0]), int(given[1])
branch = given[2:2 + n]
best = int(expected[0])
if len(got) != n + 1:
    no(f"expected {n + 1} numbers, found {len(got)}")
try:
    values = [int(x) for x in got]
except ValueError:
    no("the output holds something that is not an integer")
b, bench = values[0], values[1:]
if b > best:
    no(f"{b} benches used, {best} are enough")
if b < best:
    no(f"{b} benches cannot seat everyone")
used = [0] * (b + 1)
pairs = set()
for i in range(n):
    x = bench[i]
    if not 1 <= x <= b:
        no(f"student {i + 1} is on bench {x}, outside 1..{b}")
    used[x] += 1
    if used[x] > k:
        no(f"bench {x} has more than {k} students")
    if (x, branch[i]) in pairs:
        no(f"bench {x} has two students of branch {branch[i]}")
    pairs.add((x, branch[i]))
