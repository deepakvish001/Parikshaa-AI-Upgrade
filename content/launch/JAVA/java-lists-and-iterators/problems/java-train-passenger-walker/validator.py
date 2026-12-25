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


c, q = ints(2, 0)
need(1 <= c <= 1000 and q <= 20000, "c or q out of range")
total = 0
for _ in range(c):
    p = [int(x) for x in line().split()]
    need(p and p[0] == len(p) - 1, "bad coach")
    need(all(1 <= x <= 100 for x in p[1:]), "bad age")
    total += p[0]
need(total <= 100000, "too many passengers")
ks = 0
for _ in range(q):
    p = line().split()
    need(len(p) == 2 and p[0] in ("F", "T") and int(p[1]) >= 1, "bad command")
    ks += int(p[1])
need(ks <= 100000, "sum of k too large")

need(AT == len(DATA), "extra lines at the end")
