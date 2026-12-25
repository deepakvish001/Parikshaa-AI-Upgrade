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


e = ints(1, 1, 40000)[0]
placed, live, asked = 0, set(), False
for _ in range(e):
    row = ints(None, 0, 100000)
    if row[0] == 1:
        need(len(row) == 4, "type 1 has p s d")
        _, p, s, d = row
        need(p >= 1 and d >= 1 and s + d <= p, "bad stand")
        placed += 1
        live.add(placed)
    elif row[0] == 2:
        need(len(row) == 2 and row[1] in live, "not a stand in the museum")
        live.remove(row[1])
    else:
        need(row[0] == 3 and len(row) == 2, "bad event")
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
