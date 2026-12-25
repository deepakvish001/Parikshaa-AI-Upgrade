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


bottom = line().strip()
need(2 <= len(bottom) <= 8 and all(c in "ABCDE" for c in bottom), "bad bottom row")
m = ints(1, 0, 125)[0]
seen = set()
for _ in range(m):
    r = line().strip()
    need(len(r) == 3 and all(c in "ABCDE" for c in r), "a rule is three letters from A to E")
    need(r not in seen, "rules must be different")
    seen.add(r)

need(AT == len(DATA), "extra lines at the end")
