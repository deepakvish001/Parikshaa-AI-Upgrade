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


m = ints(1, 1, 10)[0]
sizes = []
for _ in range(m):
    a = line().split()
    need(len(a) >= 3 and a[0].isdigit() and 1 <= int(a[1]) <= 8 and len(a) == 2 + int(a[1]), "bad route")
    need(all(x.isalpha() and x.islower() and len(x) <= 8 for x in a[2:]), "bad stop")
    sizes.append(int(a[1]))
q = ints(1, 0, 100)[0]
for i in range(1, q + 1):
    a = line().split()
    need(len(a) == 4 and 0 <= int(a[0]) < i and 1 <= int(a[1]) <= m and 1 <= int(a[2]) <= sizes[int(a[1]) - 1], "bad change")
    need(a[3].isalpha() and a[3].islower() and len(a[3]) <= 8, "bad name")

need(AT == len(DATA), "extra lines at the end")
