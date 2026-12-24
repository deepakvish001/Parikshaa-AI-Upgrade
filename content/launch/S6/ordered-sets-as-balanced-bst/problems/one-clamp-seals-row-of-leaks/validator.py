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


q = ints(1, 1, 10**5)[0]
clamps = 0
for _ in range(q):
    parts = line().split()
    need(len(parts) >= 2 and parts[0] in ("leak", "clamp"), "bad event")
    need(len(parts) == (2 if parts[0] == "leak" else 3), "bad event length")
    need(all(p.isdigit() and int(p) <= 10**9 for p in parts[1:]), "number out of range")
    clamps += parts[0] == "clamp"
need(clamps >= 1, "at least one clamp")

need(AT == len(DATA), "extra lines at the end")
