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


q, = ints(1, 1)
need(q <= 5000, "q is too large")
made = 0
for _ in range(q):
    w = line().split()
    need(len(w) >= 1 and w[0] in ("make", "cancel", "find", "count"), "bad command")
    need(len(w) == (1 if w[0] == "count" else 2), "bad length")
    if w[0] == "make":
        need(w[1].isalpha() and w[1].islower() and len(w[1]) <= 10, "bad name")
        made += 1
    elif w[0] == "cancel":
        need(501 <= int(w[1]) < 501 + made, "no such card")
    elif w[0] == "find":
        need(1 <= int(w[1]) <= 100000, "bad id")

need(AT == len(DATA), "extra lines at the end")
