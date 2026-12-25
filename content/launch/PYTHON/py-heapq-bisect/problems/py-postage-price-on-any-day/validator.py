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


q, = ints(1, 1, 50000)
shown = copies = 0
size = {"set": 4, "drop": 3, "ask": 3, "changes": 4, "copy": 3}
for _ in range(q):
    p = line().split()
    need(p and p[0] in size and len(p) == size[p[0]], "bad line")
    v = [int(x) for x in p[1:]]
    need(0 <= v[0] <= 2, "bad book")
    if p[0] == "copy":
        need(0 <= v[1] <= 2, "bad book")
        copies += 1
    else:
        need(1 <= v[1] <= 10**9, "bad day")
    if p[0] == "set":
        need(0 <= v[2] <= 10**6, "bad price")
    if p[0] == "changes":
        need(v[1] <= v[2] <= 10**9, "bad range")
    shown += p[0] in ("drop", "ask", "changes")
need(shown > 0 and copies <= 100, "prints nothing or too many copies")

need(AT == len(DATA), "extra lines at the end")
