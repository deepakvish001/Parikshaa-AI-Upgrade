import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 60)[0]
high = wide = full = 0


def table(rows, cols):
    for _ in range(rows):
        row = line().split()
        need(len(row) == cols and all(-100 <= float(x) <= 100 for x in row), "a row of %d numbers from -100 to 100" % cols)


for _ in range(t):
    R, C, k, g = ints(4, 0, 60000)
    need(1 <= R <= 300 and 1 <= C <= 300 and k >= 1 and g <= 2000, "R, C, k or g out of range")
    heights, widths = ints(R, 1, 60000), ints(C, 1, 60000)
    high += sum(heights) * k
    wide += sum(widths) * k
    need(high <= 60000 and wide <= 60000, "k times the rows of X, and of Y, is at most 60000")
    table(sum(widths), k)
    seen = set()
    for _ in range(g):
        parts = line().split()
        need(len(parts) >= 3 and parts[0].isdigit() and parts[1].isdigit(), "a tile's place")
        i, j = int(parts[0]), int(parts[1])
        need(i < R and j < C and (i, j) not in seen, "a new place on the carpet")
        seen.add((i, j))
        if parts[2] == "plain":
            need(len(parts) == 4 and -100 <= float(parts[3]) <= 100, "one number c")
            need(heights[i] == widths[j], "a plain tile is square")
        else:
            need(parts[2:] == ["full"], "plain or full")
            full += heights[i] * widths[j]
            need(full <= 100000, "at most 100000 numbers in full tiles")
            table(heights[i], widths[j])

need(AT == len(DATA), "extra lines at the end")
