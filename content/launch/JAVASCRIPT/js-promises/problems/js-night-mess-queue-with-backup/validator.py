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


q = ints(1, 0, 2000)[0]
seen = set()
for _ in range(q):
    roll, a, p, b, r = line().split()
    need(1 <= int(roll) <= 100000 and roll not in seen, "bad roll")
    seen.add(roll)
    need(a in ("ok", "empty", "closed", "fire") and b in ("ok", "empty", "closed", "fire"), "bad result")
    need(0 <= int(p) <= 500 and 0 <= int(r) <= 500, "bad price")

need(AT == len(DATA), "extra lines at the end")
