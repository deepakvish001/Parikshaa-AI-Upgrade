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


n, q = ints(2, 1)
need(n <= 100 and q <= 2000, "n or q is too large")
for _ in range(n):
    need(len(line().split()) == 1, "bad name")
made = 0
for _ in range(q):
    p = line().split()
    if p[0] == "2":
        need(len(p) == 3 and 1 <= int(p[1]) <= made and p[2] in ("bare", "screen"), "bad press")
    else:
        need(p[0] in ("1", "3", "4") and len(p) == 3 and 1 <= int(p[1]) <= n, "bad operation")
        if p[0] != "3":
            need(1 <= int(p[2]) <= 500, "bad weight")
        if p[0] == "1":
            made += 1

need(AT == len(DATA), "extra lines at the end")
