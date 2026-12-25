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


q = ints(1, 1, 2000)[0]
count = 0
for _ in range(q):
    p = line().split(" ")
    need(len(p) >= 2, "a name and the cash are needed")
    need(p[0].isalpha() and p[0].islower() and len(p[0]) <= 10, "bad name")
    for x in p[1:]:
        need(x.isdigit() and str(int(x)) == x, "bad number")
    need(all(1 <= int(x) <= 10000 for x in p[1:-1]), "bad price")
    need(int(p[-1]) <= 10**9, "bad cash")
    count += len(p) - 2
need(count <= 50000, "too many prices")

need(AT == len(DATA), "extra lines at the end")
