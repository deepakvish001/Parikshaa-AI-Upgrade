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


q = ints(1, 2, 2000)[0]
asked = 0
for i in range(q):
    p, *rest = line().split(" ")
    need(p in ("hall", "seat", "back", "free") and all(x.isdigit() for x in rest), "a command and its numbers")
    need(i > 0 or p == "hall", "the first command is a hall")
    a = [int(x) for x in rest]
    if p == "hall":
        need(len(a) >= 2 and 1 <= a[0] <= 20 and len(a) == a[0] + 1 and all(1 <= x <= 40 for x in a[1:]), "rows")
        continue
    asked += 1
    need(len(a) == {"seat": 1, "back": 2, "free": 0}[p], "how many numbers")
    need(p != "seat" or 1 <= a[0] <= 40, "size")
    need(p != "back" or all(1 <= x <= 50 for x in a), "row or seat")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
