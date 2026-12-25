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


wait, longest, q = ints(3, 1)
need(wait <= longest <= 1000000 and q <= 5000, "bad first line")
before = 0
for _ in range(q):
    p = line().split()
    need(p[1] in ("p", "c", "n") and len(p) == (2 if p[1] == "n" else 3), "bad operation")
    need(before <= int(p[0]) <= 1000000000, "time goes back or is too large")
    before = int(p[0])
    if p[1] != "n":
        need(1 <= int(p[2]) <= 100, "no such bed")

need(AT == len(DATA), "extra lines at the end")
