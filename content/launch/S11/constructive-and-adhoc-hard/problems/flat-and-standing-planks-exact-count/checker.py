import re
import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
e = o = 0
for q in range(inp[0]):
    n, m, h, r, c = inp[1 + 5 * q:6 + 5 * q]
    possible = exp[e] != "-1"
    e += n if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but such a floor exists")
        o += 1
        continue
    rows = out[o:o + n]
    o += n
    if len(rows) != n or any(len(row) != m or set(row) - set("-|#") for row in rows):
        fail(f"case {q + 1}: need {n} rows of {m} characters - | #")
    if "".join(rows).count("#") != 1 or rows[r - 1][c - 1] != "#":
        fail(f"case {q + 1}: the pillar is not exactly at its place")
    for line, sign in [(row, "-") for row in rows] + [("".join(col), "|") for col in zip(*rows)]:
        for run in re.findall(re.escape(sign) + "+", line):
            if len(run) % 2:
                fail(f"case {q + 1}: a run of {len(run)} signs {sign} is not made of planks")
    flat = "".join(rows).count("-") // 2
    if flat != h:
        fail(f"case {q + 1}: {flat} flat planks, not {h}")
    if not possible:
        fail(f"case {q + 1}: a valid drawing where the reference says -1")
if o != len(out):
    fail("extra output")
