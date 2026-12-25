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


(q,) = ints(1, 1)
need(q <= 2000, "q is too large")
opened = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("open", "safe", "put", "close", "alarm"), "bad command")
    need(len(p) == (2 if p[0] in ("open", "safe", "put") else 1), "bad words")
    if p[0] in ("open", "safe"):
        need(1 <= len(p[1]) <= 6 and p[1].isalnum() and p[1] == p[1].lower(), "bad name")
        opened += 1
    if p[0] == "put":
        need(1 <= int(p[1]) <= 1000000000, "bad weight")
    if p[0] == "close":
        need(opened > 0, "close with no bag")
        opened -= 1

need(AT == len(DATA), "extra lines at the end")
