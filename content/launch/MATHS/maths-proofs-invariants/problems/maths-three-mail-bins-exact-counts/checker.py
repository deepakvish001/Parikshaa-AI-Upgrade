import sys


def fail(why):
    print(why)
    sys.exit(1)


a, b, c, x, y, z = map(int, open(sys.argv[1]).read().split())
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if not out:
    fail("no output")
if out[0] == "-1":
    if len(out) != 1:
        fail("extra text after -1")
    if expected[0] != "-1":
        fail("a list of moves exists")
    sys.exit(0)
if not out[0].isdigit() or len(out[0]) > 7:
    fail("first token is not a move count")
k = int(out[0])
if k > 300000:
    fail("more than 300000 moves")
if len(out) != (1 if k == 0 else 2):
    fail("wrong number of tokens")
moves = out[1] if k else ""
if len(moves) != k:
    fail("the string does not have K moves")
state = [a, b, c]
for i, m in enumerate(moves):
    if m not in "ABC":
        fail("a move must be A, B or C")
    t = "ABC".index(m)
    for j in range(3):
        state[j] += 2 if j == t else -1
    if min(state) < 0:
        fail(f"move {i + 1} takes from an empty bin")
if state != [x, y, z]:
    fail("the moves do not end at the target")
if expected[0] == "-1":
    fail("the checker believed this impossible but the list works")
