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


n, q = ints(2, 1, 40000)
s = line().strip()
need(len(s) == n and set(s) <= set("RGB"), "bad posts")
asked = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("1", "2") and len(p) == (4 if p[0] == "1" else 3), "bad order")
    l, r = int(p[1]), int(p[2])
    need(1 <= l <= r <= n, "bad range")
    if p[0] == "1":
        need(len(p[3]) == 3 and set(p[3]) <= set("RGB"), "bad table")
    else:
        asked += 1
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
