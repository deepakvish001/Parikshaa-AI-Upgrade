import sys


def fail(text):
    print(text)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
t = int(data[0])
if len(got) != t:
    fail("expected one line a case")
for case in range(t):
    n, d = int(data[2 * case + 1]), int(data[2 * case + 2])
    if want[case] == "-1":
        if got[case] != "-1":
            fail(f"case {case + 1}: no choice exists")
        continue
    s = got[case]
    if len(s) != n or set(s) - {"L", "R"}:
        fail(f"case {case + 1}: not a string of {n} letters L and R")
    lean = sum(2 * i + 1 if c == "L" else -(2 * i + 1) for i, c in enumerate(s))
    if lean != d:
        fail(f"case {case + 1}: difference is {lean}, not {d}")
