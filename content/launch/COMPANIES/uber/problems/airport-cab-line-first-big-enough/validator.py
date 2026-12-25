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


n, q = ints(2, 1, 15 * 10**4)
need(q <= 7 * 10**4, "q is too large")
ints(n, 1, 10**6)
for _ in range(q):
    parts = line().split()
    need(len(parts) == 2 and parts[0] in ("J", "L", "R"), "an event is a letter J, L or R and one integer")
    need(parts[1].isdigit(), "the value must be a whole number")
    v = int(parts[1])
    need(1 <= v <= (3 * 10**5 if parts[0] == "L" else 10**6), "value out of range")

need(AT == len(DATA), "extra lines at the end")
