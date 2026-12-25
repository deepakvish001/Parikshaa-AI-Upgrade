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
need(1 <= n <= 200 and q <= 1000, "n or q is out of range")
for _ in range(n):
    p = line().split()
    need(len(p) == 3 and p[0].isalpha() and len(p[0]) <= 10, "bad name")
    need(1 <= int(p[1]) <= 12 and len(p[2]) == 10 and p[2].isdigit(), "bad class or phone")
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("E", "C", "F", "P", "T") and len(p) == (3 if p[0] in ("E", "T") else 2), "bad operation")
    for v in p[1:]:
        need(1 <= int(v) <= n, "bad form number")

need(AT == len(DATA), "extra lines at the end")
