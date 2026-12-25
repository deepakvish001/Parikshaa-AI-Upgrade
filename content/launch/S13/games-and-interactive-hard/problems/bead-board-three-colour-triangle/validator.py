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


n = ints(1, 2, 600)[0]
rows = []
for _ in range(n):
    s = line()
    need(len(s) == n and set(s) <= set("RGB"), "a row must have n letters R, G or B")
    rows.append(s)
need("B" not in rows[0] and rows[0][0] == "R" and rows[0][-1] == "G", "the first row breaks the rule")
need(all(s[0] != "G" for s in rows), "the first column breaks the rule")
need(all(s[-1] != "R" for s in rows), "the last column breaks the rule")
need(rows[-1] == "B" * n, "the last row must be blue")

need(AT == len(DATA), "extra lines at the end")
