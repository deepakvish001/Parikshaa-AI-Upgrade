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


m, q = ints(2, 1, 10**4)
need(m <= 6, "at most 6 values")
values = ints(m, 1, 10**5)
need(all(a < b for a, b in zip(values, values[1:])), "values go from small to large")
outs = 0
for i in range(q):
    p = line().split()
    need(len(p) > 0 and p[0] in ("in", "out"), "in or out")
    need(all(x.isdigit() for x in p[1:]), "numbers expected")
    if p[0] == "in":
        need(len(p) == m + 1 and all(int(x) <= 10**9 for x in p[1:]), "m counts up to 1e9")
    else:
        need(len(p) == 2 and 1 <= int(p[1]) <= 10**14, "amount out of range")
        outs += 1
need(outs >= 1, "at least one out")

need(AT == len(DATA), "extra lines at the end")
