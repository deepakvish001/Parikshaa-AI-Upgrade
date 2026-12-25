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


n, q = ints(2, 0)
need(1 <= n <= 100 and q <= 1000, "n or q out of range")
for _ in range(n):
    p = line().split()
    need(len(p) in (3, 5) and p[0] == ("1" if len(p) == 3 else "2"), "bad card line")
    need(p[1].isalpha() and p[1].islower() and len(p[1]) <= 10, "bad name")
    need(-1000 <= int(p[2]) <= 1000, "bad jersey")
    if len(p) == 5:
        need(0 <= int(p[3]) <= 1000 and 0 <= int(p[4]) <= 100000, "bad record")
for _ in range(q):
    i, r = ints(2, 0, 300)
    need(1 <= i <= n, "bad card number")

need(AT == len(DATA), "extra lines at the end")
