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


a, q = ints(2, 1, 1000)
need(a <= 10, "a")
names = line().split()
need(len(names) == a, "names")
funcs = [[]]
people = a
printed = 0
binds = 0
for i in range(q):
    w = line().split()
    c = w[0]
    need(c in ("bind", "plain", "method", "call", "new"), "command")
    lead = 1 if c in ("plain", "new") else 2
    k = int(w[1 + lead])
    items = w[2 + lead:]
    need(0 <= k <= 4 and len(items) == k and all(1 <= len(x) <= 5 and x.islower() for x in items), "items")
    if c == "bind":
        f, p = int(w[1]), int(w[2])
        need(0 <= f < len(funcs) and 0 <= p < people, "bind")
        funcs.append(funcs[f] + items)
        binds += 1
        continue
    f = int(w[2]) if lead == 2 else int(w[1])
    need(0 <= f < len(funcs), "function")
    if lead == 2:
        need(0 <= int(w[1]) < people, "courier")
    printed += 1
    if c == "new" and (funcs[f] + items)[:1] != ["depot"]:
        people += 1
need(binds <= 20 and printed > 0, "limits")

need(AT == len(DATA), "extra lines at the end")
