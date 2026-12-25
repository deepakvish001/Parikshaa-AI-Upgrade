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


h, w, q = line().split()
h, w, q = int(h), int(w), int(q)
need(1 <= h <= 30000 and 1 <= w <= 8 and 1 <= q <= 30000, "sizes")
def good(s):
    need(len(s) == w and set(s) <= set("LDRX"), "bad row")
for _ in range(h):
    good(line().strip())
asked = 0
for _ in range(q):
    part = line().split()
    if part[0] == "1":
        need(len(part) == 3 and 1 <= int(part[1]) <= h, "bad change")
        good(part[2])
    else:
        need(part[0] == "2" and len(part) == 4, "bad event")
        l, r, c = int(part[1]), int(part[2]), int(part[3])
        need(1 <= l <= r <= h and 1 <= c <= w, "bad test")
        asked += 1
need(asked >= 1, "no event of type 2")

need(AT == len(DATA), "extra lines at the end")
