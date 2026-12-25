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


n, m, q = ints(3, 1, 30000)
a = ints(n, 0, m)
b = ints(m, 0, n)
for _ in range(q):
    t, k, c = ints(3, -1, 30000)
    need(t in (1, 2), "bad type")
    need(c in (1, -1), "c must be 1 or -1")
    vals, top = (a, m) if t == 1 else (b, n)
    need(1 <= k <= len(vals), "bad index")
    vals[k - 1] += c
    need(0 <= vals[k - 1] <= top, "value out of range")

need(AT == len(DATA), "extra lines at the end")
