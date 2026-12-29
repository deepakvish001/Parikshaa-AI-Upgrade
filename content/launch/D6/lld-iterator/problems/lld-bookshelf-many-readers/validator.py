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
size = {"add": 2, "walk": 2, "more": 1, "next": 1, "restart": 1, "fork": 2, "pairs": 1}
on, books, asked = set(), {}, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its names")
    need(all(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a name")
    if name == "add":
        books[a[0]] = books.get(a[0], 0) + 1
        need(books[a[0]] <= 30 and a[1] != "none", "a full shelf or a title none")
    elif name == "walk":
        on.add(a[0])
    elif name != "pairs":
        need(a[0] in on, "a reader without a walk")
        if name == "fork":
            on.add(a[1])
    asked += name in ("more", "next", "pairs")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
