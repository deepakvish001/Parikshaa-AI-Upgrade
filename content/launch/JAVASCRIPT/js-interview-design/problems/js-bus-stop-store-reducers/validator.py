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


k, q = ints(2, 1)
need(k <= 8 and q <= 2000, "k or q is too large")
routes = line().split()
need(len(routes) == k and len(set(routes)) == k, "routes")
subbed = set()
last = ""
for _ in range(q):
    w = line().split()
    last = w[0]
    if w[0] in ("add", "set"):
        need(len(w) == 3 and -100 <= int(w[2]) <= 100, "value")
    elif w[0] == "all":
        need(len(w) == 2 and -100 <= int(w[1]) <= 100, "value")
    elif w[0] == "sub":
        need(w[2] in ("plain", "once", "drop", "join") and len(w) == (4 if w[2] in ("drop", "join") else 3), "sub")
        names = [w[1]] + ([w[3]] if w[2] == "join" else [])
        for x in names:
            need(x not in subbed, "name twice")
            subbed.add(x)
    elif w[0] == "unsub":
        need(len(w) == 2, "unsub")
    else:
        need(w == ["get"], "command")
need(last == "get", "last is get")
need(len(subbed) <= 30, "too many listeners")

need(AT == len(DATA), "extra lines at the end")
