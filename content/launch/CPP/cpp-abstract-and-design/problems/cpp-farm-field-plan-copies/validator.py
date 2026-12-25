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


q = ints(1, 1, 600)[0]
groups = []
n = 0
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("rect", "tri", "group", "copy", "add", "widen", "show"), "bad operation")
    need(len(w) == {"rect": 3, "tri": 3, "group": 1, "copy": 2, "add": 3, "widen": 3, "show": 2}[w[0]], "wrong length")
    v = [int(x) for x in w[1:]]
    if w[0] in ("rect", "tri"):
        need(all(1 <= x <= 1000 for x in v), "bad side")
        n += 1
        groups.append(False)
    elif w[0] == "group":
        n += 1
        groups.append(True)
    else:
        need(1 <= v[0] <= n, "no such plan")
        if w[0] == "copy":
            n += 1
            groups.append(groups[v[0] - 1])
        elif w[0] == "add":
            need(groups[v[0] - 1] and 1 <= v[1] <= n, "bad add")
        elif w[0] == "widen":
            need(1 <= v[1] <= 1000, "bad d")

need(AT == len(DATA), "extra lines at the end")
