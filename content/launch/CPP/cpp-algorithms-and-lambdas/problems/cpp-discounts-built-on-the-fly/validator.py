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


q = ints(1, 1, 60000)[0]
parts = []
def old(t):
    i = int(t)
    need(1 <= i <= len(parts), "offer not made yet")
    return parts[i - 1]
for _ in range(q):
    p = line().split()
    need(len(p) > 0, "empty command")
    op = p[0]
    if op in ("frozen", "live"):
        need(len(p) == 1, "bad command")
        parts.append(1)
    elif op == "flat":
        need(len(p) == 2 and 0 <= int(p[1]) <= 10**9, "bad flat")
        parts.append(1)
    elif op == "rate":
        need(len(p) == 2 and 0 <= int(p[1]) <= 100, "bad rate")
    elif op == "chain":
        need(len(p) == 3, "bad chain")
        parts.append(old(p[1]) + old(p[2]))
    elif op == "first":
        need(len(p) == 3 and 1 <= int(p[1]) <= 10**9, "bad first")
        parts.append(old(p[2]) + 1)
    elif op == "copy":
        need(len(p) == 2, "bad copy")
        parts.append(old(p[1]))
    else:
        need(op == "bill" and len(p) == 3 and 0 <= int(p[2]) <= 10**9, "bad bill")
        old(p[1])
    need(not parts or parts[-1] <= 20, "too many parts")

need(AT == len(DATA), "extra lines at the end")
