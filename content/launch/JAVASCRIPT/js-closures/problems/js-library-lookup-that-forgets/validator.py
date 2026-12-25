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


cap, life, q = ints(3, 1)
need(cap <= 1000 and life <= 1000000 and q <= 20000, "a size is too large")
for _ in range(q):
    p = line().split()
    need(p[0] in ("g", "s", "t") and len(p) == {"g": 3, "s": 4, "t": 2}[p[0]], "bad operation")
    if p[0] == "t":
        need(0 <= int(p[1]) <= 1000000, "d out of range")
    else:
        need(all(1 <= len(w) <= 6 and w.isalpha() and w.islower() for w in p[1:3]), "bad word")
        if p[0] == "s":
            need(-1 <= int(p[3]) <= 1000, "v out of range")

need(AT == len(DATA), "extra lines at the end")
