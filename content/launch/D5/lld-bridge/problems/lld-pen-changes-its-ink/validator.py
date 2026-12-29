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


q = ints(1, 1, 400)[0]
def word(x, most):
    return 1 <= len(x) <= most and all((c.isascii() and c.islower()) or c.isdigit() or c in "-_" for c in x)
size = {"bottle": 2, "gel": 2, "magic": 0, "pen": 1, "write": 1, "change": 1, "page": 0, "used": 0}
inks, pens, asked = set(), set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] + 1, "a command and its words")
    key, a = rest[0], rest[1:]
    need(word(key, 12), "a name")
    if name in ("bottle", "gel", "magic"):
        need(key not in inks, "an ink's name is used once")
        inks.add(key)
        need(not a or (word(a[0], 8) and a[1].isdigit() and 1 <= int(a[1]) <= 1000), "colour and amount")
    elif name == "pen":
        need(key not in pens and a[0] in inks, "a new pen with a known ink")
        pens.add(key)
    else:
        need(key in pens, "unknown pen")
        need(name != "write" or word(a[0], 8), "a word")
        need(name != "change" or a[0] in inks, "unknown ink")
        asked += 1
need(asked > 0, "no pen is used")

need(AT == len(DATA), "extra lines at the end")
