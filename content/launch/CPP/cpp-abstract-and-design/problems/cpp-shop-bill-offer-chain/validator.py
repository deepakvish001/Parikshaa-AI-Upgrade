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
need(n <= 50 and q <= 2000, "n or q is too large")
ints(n, 1, 10**6)
made = 0
alive = set()
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("free", "pct", "flat", "drop", "used", "bill"), "bad operation")
    v = [int(x) for x in w[1:]]
    if w[0] == "free":
        need(len(v) == 2 and 1 <= v[0] <= n and 2 <= v[1] <= 100, "bad free")
    elif w[0] == "pct":
        need(len(v) == 1 and 0 <= v[0] <= 100, "bad pct")
    elif w[0] == "flat":
        need(len(v) == 2 and all(0 <= x <= 10**12 for x in v), "bad flat")
    elif w[0] == "bill":
        need(v and 0 <= v[0] <= 20 and len(v) == 1 + 2 * v[0], "bad bill")
        need(all(1 <= v[i] <= n and 1 <= v[i + 1] <= 1000 for i in range(1, len(v), 2)), "bad line")
    else:
        need(len(v) == 1 and v[0] >= 1, "bad id")
    if w[0] in ("free", "pct", "flat"):
        made += 1
        alive.add(made)
        need(len(alive) <= 50, "too many rules")
    elif w[0] == "drop":
        alive.discard(v[0])

need(AT == len(DATA), "extra lines at the end")
