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
word = lambda s: 1 <= len(s) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in s)
engines = ("index", "server", "house")
titles = set()
box = False
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(all(word(x) for x in a), "words")
    if name == "page":
        need(len(a) >= 3 and a[1].isdigit() and 1 <= int(a[1]) <= 4 and len(a) == int(a[1]) + 2, "a page")
        need(a[0] not in titles, "a title twice")
        titles.add(a[0])
    elif name == "box":
        need(len(a) == 2 and a[0] in engines and a[1].isdigit() and 1 <= int(a[1]) <= 20, "a box")
        box = True
    elif name == "switch":
        need(box and len(a) == 1 and a[0] in engines, "a switch")
    elif name == "type":
        need(box and len(a) == 1, "a word for an open box")
        asked += 1
    else:
        need(name == "calls" and not a, "a command")
        asked += 1
need(len(titles) <= 300, "too many pages")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
