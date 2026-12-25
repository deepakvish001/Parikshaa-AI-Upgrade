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
need(n <= 100 and q <= 2000, "n or q too large")
for _ in range(n):
    p = line().split()
    need(len(p) == 2 and -1000 <= int(p[1]) <= 1000, "bad clerk line")
made = 0
for _ in range(q):
    p = line().split()
    if p[0] == "collect":
        k = int(p[2])
        need(1 <= int(p[1]) <= n and 0 <= k <= 20 and len(p) == 3 + k, "bad collect")
        need(all(-1000 <= int(x) <= 1000 for x in p[3:]), "coin out of range")
        made += 1
    else:
        need(p[0] in ("show", "lend") and 1 <= int(p[1]) <= made, "bad report number")
        need(len(p) == (2 if p[0] == "show" else 3), "bad line")
        need(p[0] == "show" or 1 <= int(p[2]) <= n, "bad clerk")

need(AT == len(DATA), "extra lines at the end")
