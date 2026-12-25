import sys


def fail(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
n = int(data[0])
if not out:
    fail("no output")
if expected[0] == "NO":
    if out != ["NO"]:
        fail("there is no valid choice, so the output must be NO")
    sys.exit(0)
if out[0] != "YES" or len(out) != 2:
    fail("expected YES and one string")
pick = out[1]
if len(pick) != n or set(pick) - {"A", "B"}:
    fail("the string must have n letters A or B")
shelves, lines = set(), set()
for i, c in enumerate(pick):
    at = 1 + 4 * i + (2 if c == "B" else 0)
    r, p = data[at], data[at + 1]
    if r in shelves:
        fail("two snakes share a shelf")
    if p in lines:
        fail("two snakes share a power line")
    shelves.add(r)
    lines.add(p)
