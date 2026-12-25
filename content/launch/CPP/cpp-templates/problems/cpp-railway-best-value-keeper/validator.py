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


target, q = ints(2, -1000, 2000)
need(-1000 <= target <= 1000 and 1 <= q <= 2000, "target or q out of range")
for _ in range(q):
    part = line().split()
    op = part[0]
    need(op in ("1", "2", "3", "4", "5", "6"), "bad op")
    need(len(part) == (3 if op == "4" else 2), "wrong token count")
    if op == "3":
        s = part[1]
        need(1 <= len(s) <= 12 and s.isalpha() and s.islower(), "bad name")
    elif op == "4":
        need(1 <= int(part[1]) <= 10**6 and abs(int(part[2])) <= 1000, "bad train")
    else:
        hi = {"1": 10**9, "6": 10**9, "2": 10**18, "5": 1000}[op]
        need(abs(int(part[1])) <= hi, "value out of range")

need(AT == len(DATA), "extra lines at the end")
