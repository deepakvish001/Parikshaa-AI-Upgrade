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
size = {"row": 2, "clear": 0, "csv": 1, "text": 2, "tags": 1, "export": 0}
held = exports = 0
def number(w, hi):
    return w.isdigit() and 1 <= int(w) <= hi
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command")
    if name == "row":
        need(1 <= len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
        need(number(a[1], 10000), "an amount")
        held += 1
        need(held <= 200, "too many rows")
    elif name == "clear":
        held = 0
    elif name == "export":
        exports += 1
    else:
        need(number(a[0], 50) and all(number(x, 10000) for x in a[1:]), "a page size or a least amount")
need(1 <= exports <= 100, "exports")

need(AT == len(DATA), "extra lines at the end")
