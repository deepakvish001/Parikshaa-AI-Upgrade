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


(q,) = ints(1, 1, 50000)
ints(2, 1, 10 ** 9)
for _ in range(q):
    p = line().split(" ")
    need(p[0] in ("put", "get", "peek") and len(p) == (5 if p[0] == "put" else 3), "bad operation")
    need(p[1] in ("1", "2") and 1 <= len(p[2]) <= 8 and p[2].isalnum() and p[2] == p[2].lower(), "shelf or name")
    if p[0] == "put":
        need(0 <= int(p[3]) <= 10 ** 9 and 1 <= int(p[4]) <= 10 ** 9, "value or size")

need(AT == len(DATA), "extra lines at the end")
