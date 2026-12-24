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


q = ints(1, 1, 5 * 10**4)[0]
last = 0
for _ in range(q):
    p = line().split()
    need(p[0] in ("S", "G") and len(p) == (4 if p[0] == "S" else 3), "bad operation")
    need(1 <= int(p[1]) <= 10**5 and 1 <= int(p[2]) <= 10**9, "number out of range")
    if p[0] == "S":
        need(int(p[2]) > last, "change times must increase")
        need(0 <= int(p[3]) <= 10**6, "value out of range")
        last = int(p[2])

need(AT == len(DATA), "extra lines at the end")
