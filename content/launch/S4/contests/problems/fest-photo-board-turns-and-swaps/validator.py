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


first = line().split()
need(len(first) == 3, "three numbers on line 1")
r, c, q = map(int, first)
need(r >= 1 and c >= 1 and r * c <= 10**5, "board size out of range")
need(1 <= q <= 5 * 10**4, "q out of range")
for _ in range(r):
    row = line()
    need(len(row) == c and all("a" <= ch <= "z" for ch in row), "a row must have C lowercase letters")
h, w = r, c
for _ in range(q):
    parts = line().split()
    if parts == ["T"]:
        h, w = w, h
        continue
    need(len(parts) == 3 and parts[0] in ("R", "C"), "bad change")
    size = h if parts[0] == "R" else w
    need(1 <= int(parts[1]) <= size and 1 <= int(parts[2]) <= size, "row or column number out of range")

need(AT == len(DATA), "extra lines at the end")
