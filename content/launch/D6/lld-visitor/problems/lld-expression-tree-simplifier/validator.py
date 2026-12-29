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


q = ints(1, 2, 500)[0]
def good(name):
    return 0 < len(name) <= 8 and name[0].isalpha() and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name)
def number(text, lo, hi):
    need(text.isdigit() and text == str(int(text)) and lo <= int(text) <= hi, "a number out of range")
size = {}
asked = 0
count = {"num": 2, "var": 2, "add": 3, "mul": 3, "show": 1, "simplify": 1, "replace": 3, "raise": 2, "try": 3}
for _ in range(q):
    name, *a = line().split(" ")
    need(name in count and len(a) == count[name] and good(a[0]), "a known command and its words")
    if name in ("num", "var"):
        if name == "num":
            number(a[1], 0, 20)
        else:
            need(good(a[1]), "a name")
        size[a[0]] = 1
        continue
    if name in ("add", "mul"):
        need(a[1] in size and a[2] in size, "an expression that was saved")
        size[a[0]] = size[a[1]] + size[a[2]]
        need(size[a[0]] <= 10, "an expression too large")
        continue
    need(a[0] in size, "an expression that was saved")
    asked += 1
    if name == "raise":
        number(a[1], 1, 5)
    elif name == "replace":
        need(good(a[1]) and a[2] in size, "a name and a saved expression")
    elif name == "try":
        need(good(a[1]), "a name")
        number(a[2], 0, 20)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
