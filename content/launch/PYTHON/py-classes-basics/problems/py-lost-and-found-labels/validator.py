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
need(1 <= n <= 30 and q <= 300, "n or q is out of range")
for _ in range(n):
    p = line().split("|")
    need(len(p) == 3, "bad item")
    s = p[0]
    need(1 <= len(s) <= 20 and s == s.strip() and "  " not in s and all(c in "abcdefghijklmnopqrstuvwxyz '" for c in s), "bad label")
    need(1 <= int(p[1]) <= 99 and 1 <= int(p[2]) <= 1000, "bad numbers")
for _ in range(q):
    p = line().split()
    need(p and p[0] in ("S", "R", "F", "B", "A") and len(p) == {"S": 2, "R": 2, "F": 2, "B": 1, "A": 3}[p[0]], "bad operation")
    if p[0] != "B":
        need(1 <= int(p[1]) <= n, "bad item number")
    if p[0] == "A":
        need(1 <= int(p[2]) <= 1000, "bad k")

need(AT == len(DATA), "extra lines at the end")
