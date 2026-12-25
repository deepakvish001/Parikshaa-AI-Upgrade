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
serves = 0
for _ in range(q):
    part = line().split()
    need(part and part[0] in ("J", "L", "S"), "J, L or S")
    need(len(part) == {"J": 3, "L": 2, "S": 1}[part[0]], "wrong number of values")
    need(all(x.isdigit() and 1 <= int(x) <= 10**5 for x in part[1:]), "numbers 1 to 100000")
    serves += part[0] == "S"
need(serves >= 1, "at least one S")

need(AT == len(DATA), "extra lines at the end")
