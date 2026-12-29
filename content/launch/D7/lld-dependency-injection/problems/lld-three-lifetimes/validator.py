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
life, opened, seen, asked = {}, set(), set(), 0
word = lambda s: 0 < len(s) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in s)
for _ in range(q):
    name, *a = line().split(" ")
    need(all(word(x) for x in a), "words")
    if name == "new":
        need(not a, "new stands alone")
        life, opened = {}, set()
    elif name == "put":
        need(len(a) >= 3 and a[1] in ("single", "request", "fresh"), "put")
        need(a[2].isdigit() and int(a[2]) <= 3 and len(a) == 3 + int(a[2]), "the needs")
        needs = a[3:]
        need(a[0] not in life and len(set(needs)) == len(needs) and all(x in life for x in needs), "put before")
        need(a[1] != "single" or all(life[x] == "single" for x in needs), "a single needs only singles")
        life[a[0]] = a[1]
        seen.add(a[0])
    elif name == "open":
        need(len(a) == 1, "open")
        opened.add(a[0])
    elif name == "get":
        need(len(a) == 2 and a[0] in opened and a[1] in life, "get")
        asked += 1
    else:
        need(name == "close" and len(a) == 1 and a[0] in opened, "close")
        asked += 1
need(asked > 0 and len(seen) <= 8, "nothing asked, or too many names")

need(AT == len(DATA), "extra lines at the end")
