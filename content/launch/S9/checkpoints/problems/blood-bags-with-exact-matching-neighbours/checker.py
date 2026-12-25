import sys


def fail(message):
    print(message)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, k, m = int(data[0]), int(data[1]), int(data[2])
c = [int(x) for x in data[3:3 + k]]
if got == ["-1"]:
    if want != ["-1"]:
        fail("printed -1 but a row exists")
    sys.exit(0)
if len(got) != n:
    fail("the row must have exactly n numbers")
used = [0] * k
row = []
for token in got:
    if not token.isdigit() or len(token) > 7 or not 1 <= int(token) <= k:
        fail("a group number is out of range")
    row.append(int(token))
    used[int(token) - 1] += 1
if used != c:
    fail("the row does not use the given number of bags of every group")
matches = sum(1 for i in range(1, n) if row[i] == row[i - 1])
if matches != m:
    fail(f"the row has {matches} matches, not {m}")
if want == ["-1"]:
    fail("found a row where the reference says none exists: check the reference")
