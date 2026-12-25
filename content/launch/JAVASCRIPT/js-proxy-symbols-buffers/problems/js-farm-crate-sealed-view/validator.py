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


q = ints(1, 1)[0]
need(q <= 3000, "q is too large")
count = 0
for _ in range(q):
    p = line().split()
    op = p[0]
    if op == "NEW":
        need(len(p) == 3 and p[1].isalpha() and p[1].islower() and len(p[1]) <= 8 and 0 <= int(p[2]) <= 1000, "bad NEW")
        count += 1
        continue
    need(op in ("VIEW", "ADD", "KG", "NUM", "TEXT", "PLUS", "BIGGER", "KIND", "MARK", "LABEL"), "unknown command")
    need(1 <= int(p[1]) <= count, "no such handle")
    if op == "VIEW":
        count += 1
    elif op == "ADD":
        need(-1000 <= int(p[2]) <= 1000, "x is out of range")
    elif op in ("PLUS", "BIGGER"):
        need(1 <= int(p[2]) <= count, "no such handle")
    elif op == "MARK":
        need(p[2].isalpha() and p[2].islower() and len(p[2]) <= 8, "bad word")

need(AT == len(DATA), "extra lines at the end")
