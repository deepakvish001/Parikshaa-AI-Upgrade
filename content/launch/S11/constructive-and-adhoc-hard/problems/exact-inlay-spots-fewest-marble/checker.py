import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
e = o = 0
for q in range(inp[0]):
    n, m, a, b, k = inp[1 + 5 * q:6 + 5 * q]
    possible = exp[e] != "-1"
    best = "".join(exp[e:e + n]).count("#") if possible else None
    e += n if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but {k} places are possible")
        o += 1
        continue
    rows = out[o:o + n]
    o += n
    if len(rows) != n or any(len(row) != m or set(row) - {"#", "."} for row in rows):
        fail(f"case {q + 1}: need {n} rows of {m} characters # or .")
    total = [[0] * (m + 1)]
    for row in rows:
        line = [0]
        for j, ch in enumerate(row):
            line.append(line[-1] + total[-1][j + 1] - total[-1][j] + (ch == "#"))
        total.append([line[0]] + [0] * m)
        running = 0
        for j, ch in enumerate(row):
            running += ch == "#"
            total[-1][j + 1] = total[-2][j + 1] + running
    found = 0
    for i in range(n - a + 1):
        top, low = total[i], total[i + a]
        for j in range(m - b + 1):
            found += low[j + b] - low[j] - top[j + b] + top[j] == a * b
    if found != k:
        fail(f"case {q + 1}: the floor has {found} places, not {k}")
    used = sum(row.count("#") for row in rows)
    if not possible:
        fail(f"case {q + 1}: a valid floor where the reference says -1")
    if used > best:
        fail(f"case {q + 1}: {used} marble tiles, {best} are enough")
    if used < best:
        fail(f"case {q + 1}: fewer marble tiles than the reference, the reference is wrong")
if o != len(out):
    fail("extra output")
