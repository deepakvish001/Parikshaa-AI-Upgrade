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


q = ints(1, 1, 30000)[0]
for _ in range(q):
    part = line().split()
    need(len(part) >= 1 and part[0] in ("S", "X", "R"), "unknown operation")
    need(len(part) == {"S": 2, "X": 2, "R": 3}[part[0]], "wrong number of tokens")
    if part[0] == "S":
        need(0 <= int(part[1]) <= 10 ** 9, "rating out of range")
    else:
        need(1 <= int(part[1]) <= 30000, "take out of range")
        if part[0] == "R":
            need(0 <= int(part[2]) <= 10 ** 9, "rating out of range")

need(AT == len(DATA), "extra lines at the end")
