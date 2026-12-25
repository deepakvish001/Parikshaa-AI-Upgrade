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


p = line().split()
q = int(p[0])
need(1 <= q <= 60000 and all(1 <= int(x) <= 100000 for x in p[1:]) and len(p) == 3, "bad first line")
for _ in range(q):
    p = line().split()
    need(p[0] in ("place", "use", "resize", "count"), "bad command")
    need(len(p) == {"place": 4, "use": 3, "resize": 3, "count": 2}[p[0]], "bad length")
    need(p[1] in ("1", "2"), "bad shelf")
    if p[0] in ("place", "use"):
        need(p[2].isalnum() and len(p[2]) <= 8, "bad item")
    if p[0] == "place":
        need(1 <= int(p[3]) <= 100000, "bad price")
    if p[0] == "resize":
        need(1 <= int(p[2]) <= 100000, "bad room")

need(AT == len(DATA), "extra lines at the end")
