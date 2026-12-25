import sys


def fail(text):
    print(text)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
m = int(data[1])
if want == ["-1"]:
    if got != ["-1"]:
        fail("there is no procession")
    sys.exit(0)
if len(got) != m:
    fail(f"expected {m} lane numbers")
try:
    order = [int(x) - 1 for x in got]
except ValueError:
    fail("not a number")
if len(set(order)) != m or min(order) < 0 or max(order) >= m:
    fail("every lane must appear exactly once")
lanes = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
for k in range(m):
    if lanes[order[k]][2] == lanes[order[k - 1]][2]:
        fail(f"step {k + 1} repeats a colour")
for start in lanes[order[0]][:2]:
    at = start
    for i in order:
        a, b = lanes[i][:2]
        if at == a:
            at = b
        elif at == b:
            at = a
        else:
            break
    else:
        if at == start:
            sys.exit(0)
fail("the lanes do not form a closed walk")
