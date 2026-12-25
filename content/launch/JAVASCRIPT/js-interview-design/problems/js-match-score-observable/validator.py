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
ints(n, 0, 100)
views = {"past", "live"}
screens = set()
made = 0
last = ""
for _ in range(q):
    w = line().split()
    last = w[0]
    if w[0] == "make":
        need(len(w) % 2 == 1 and 3 <= len(w) <= 11 and w[2] in views and w[1] not in views, "make")
        for i in range(3, len(w), 2):
            a = int(w[i + 1])
            need((w[i] == "map" and 0 <= a <= 100) or (w[i] == "filter" and 1 <= a <= 100) or (w[i] == "take" and 0 <= a <= 1000), "pair")
        views.add(w[1])
        made += 1
    elif w[0] == "sub":
        need(len(w) == 3 and w[2] in views and w[1] not in screens, "sub")
        screens.add(w[1])
    elif w[0] == "off":
        need(len(w) == 2, "off")
    elif w[0] == "ball":
        need(len(w) == 2 and 0 <= int(w[1]) <= 100, "ball")
    else:
        need(w == ["over"] or w == ["count"], "command")
need(made <= 30 and len(screens) <= 40, "too many views or screens")
need(last == "count", "last is count")

need(AT == len(DATA), "extra lines at the end")
