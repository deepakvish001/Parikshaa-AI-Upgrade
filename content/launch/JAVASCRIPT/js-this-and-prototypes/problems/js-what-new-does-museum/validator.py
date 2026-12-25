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


q = ints(1, 1)[0]
need(q <= 3000, "q is too large")
made = total = 0
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("make", "tag", "show"), "bad operation")
    if t[0] == "tag":
        need(len(t) == 3 and 1 <= int(t[1]) <= 5 and 0 <= int(t[2]) <= 1000, "bad tag")
    elif t[0] == "show":
        need(len(t) == 2 and 1 <= int(t[1]) <= made, "bad record")
    else:
        need(len(t) >= 3, "short make")
        kind, k = int(t[1]), int(t[2])
        need(1 <= kind <= 5 and 0 <= k <= 50000 and len(t) == 3 + k, "bad make")
        need(kind == 5 or k == (2 if kind <= 2 else 1), "wrong number of arguments")
        need(all(0 <= int(x) <= 1000 for x in t[3:]), "argument out of range")
        made += 1
        total += k
need(total <= 200000, "too many arguments")

need(AT == len(DATA), "extra lines at the end")
