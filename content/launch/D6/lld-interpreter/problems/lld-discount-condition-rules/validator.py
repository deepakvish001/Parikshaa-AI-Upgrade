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
size, asked = {}, 0


def word(w):
    need(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w) and w != "and", f"{w!r} is not a name")
    return w


def number(w, lo, hi):
    need(w.isdigit() and str(int(w)) == w and lo <= int(w) <= hi, f"{w!r} is not a number in range")


for _ in range(q):
    name, *a = line().split(" ")
    if name == "rule":
        need(len(a) >= 2, "a text")
        parts = " ".join(a[1:]).split(" and ")
        for p in parts:
            w = p.split(" ")
            need(len(w) in (1, 3), "a part")
            word(w[0])
            if len(w) == 3:
                need(w[1] in ("<", ">"), "a sign")
                number(w[2], 0, 100000)
        size[word(a[0])] = len(parts)
    elif name == "every":
        need(len(a) == 2, "every")
        number(a[1], 1, 1000)
        size[word(a[0])] = 1
    elif name == "both":
        need(len(a) == 3 and a[1] in size and a[2] in size, "both of known conditions")
        size[word(a[0])] = size[a[1]] + size[a[2]]
    elif name == "set":
        need(len(a) == 2, "set")
        word(a[0])
        number(a[1], 0, 100000)
    elif name in ("mark", "unmark"):
        need(len(a) == 1, "a mark")
        word(a[0])
    elif name == "check":
        need(len(a) == 1 and a[0] in size, "a known condition")
        asked += 1
    else:
        need(name in ("new", "asked") and not a, "a command")
        asked += name == "asked"
    need(max(size.values(), default=0) <= 50, "too many parts")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
