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


q = ints(1, 1, 2000)[0]
low = set("abcdefghijklmnopqrstuvwxyz0123456789")
good = low | set("_-")


def name_ok(s, most=12):
    return 1 <= len(s) <= most and set(s) <= good


def path_ok(s):
    p = s.split("/")
    return len(p) == 2 and name_ok(p[0]) and name_ok(p[1], 20)


def text_ok(w):
    return 1 <= len(w) <= 5 and all(1 <= len(x) <= 12 and set(x) <= low for x in w)


savers = set()
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "saver":
        need(1 <= len(a) <= 3 and all(name_ok(x) for x in a[:2]), "a saver")
        need(len(a) < 3 or a[2] in ("keep", "replace"), "keep or replace")
        savers.add(a[0])
    elif name == "save":
        need(len(a) >= 3 and a[0] in savers and name_ok(a[1]) and text_ok(a[2:]), "a save")
    elif name == "put":
        need(len(a) >= 2 and path_ok(a[0]) and text_ok(a[1:]), "a put")
    elif name in ("delete", "read"):
        need(len(a) == 1 and path_ok(a[0]), "a path")
    else:
        need(name == "writes" and not a, "an unknown command")
    asked += name in ("save", "read", "writes")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
