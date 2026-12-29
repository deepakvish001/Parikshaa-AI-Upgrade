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
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
word = lambda w: 1 <= len(w) <= 12 and set(w) <= ok
num = lambda w, lo, hi: w.isdigit() and lo <= int(w) <= hi
saved = set()
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "new":
        need(not a, "new stands alone")
    elif name in ("member", "balance", "equal"):
        need(len(a) == 1 and word(a[0]), "one name")
    elif name == "owes":
        need(len(a) == 2 and word(a[0]) and word(a[1]), "two names")
    elif name == "fixed":
        need(len(a) == 2 and word(a[0]) and num(a[1], 1, 1000000), "id and sum")
    elif name in ("exact", "percent"):
        need(len(a) > 2 and word(a[0]) and num(a[1], 1, 8) and len(a) == 2 + int(a[1]), "id, k and k numbers")
        lo, hi = (0, 1000000) if name == "exact" else (1, 100)
        need(all(num(x, lo, hi) for x in a[2:]), "a number out of range")
    else:
        need(name == "spend" and len(a) > 4 and word(a[0]) and num(a[1], 1, 1000000), "a command")
        need(a[2] in saved and num(a[3], 1, 8) and len(a) == 4 + int(a[3]), "a saved split and k names")
        need(all(word(x) for x in a[4:]) and len(set(a[4:])) == len(a) - 4, "names must differ")
    if name in ("equal", "fixed", "exact", "percent"):
        saved.add(a[0])
    asked += name in ("member", "spend", "balance", "owes")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
