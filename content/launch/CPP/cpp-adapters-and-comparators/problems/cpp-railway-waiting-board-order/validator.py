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


q = ints(1, 1, 3000)[0]
for _ in range(q):
    part = line().split()
    need(len(part) >= 1 and part[0] in ("B", "C", "F", "P"), "unknown operation")
    need(len(part) == {"B": 4, "C": 2, "F": 1, "P": 2}[part[0]], "wrong number of tokens")
    vals = [int(x) for x in part[1:]]
    if vals:
        need(1 <= vals[0] <= 10 ** 9, "pnr out of range")
    if part[0] == "B":
        need(1 <= vals[1] <= 120 and 1 <= vals[2] <= 10 ** 9, "age or stamp out of range")

need(AT == len(DATA), "extra lines at the end")
