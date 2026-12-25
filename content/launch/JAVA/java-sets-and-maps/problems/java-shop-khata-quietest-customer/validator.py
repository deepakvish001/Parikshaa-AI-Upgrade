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


q, = ints(1, 1, 60000)
for _ in range(q):
    p = line().split()
    need(p[0] in ("add", "ask", "has", "quiet", "close"), "bad command")
    need(len(p) == {"add": 3, "ask": 2, "has": 2, "quiet": 2, "close": 1}[p[0]], "bad length")
    if p[0] == "quiet":
        need(1 <= int(p[1]) <= 5, "bad k")
    elif len(p) > 1:
        need(p[1].isalnum() and len(p[1]) <= 8, "bad name")
    if p[0] == "add":
        need(1 <= int(p[2]) <= 1000000, "bad amount")

need(AT == len(DATA), "extra lines at the end")
