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


r, q = ints(2, 1)
need(r <= 1000 and q <= 10000, "r or q is too large")
for _ in range(r):
    s = line().strip()
    need(1 <= len(s) <= 30 and set(s) <= set(".x#"), "bad row")
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("1", "2", "3"), "bad request")
    if p[0] == "1":
        need(len(p) == 3 and all(-1000000 <= int(v) <= 1000000 for v in p[1:]), "bad seat request")
    else:
        need(len(p) == 2 and 0 <= int(p[1]) <= 1000000, "bad code")

need(AT == len(DATA), "extra lines at the end")
