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
asked = 0


def word(w):
    need(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w) and w not in ("and", "or"), f"{w!r} is not a name")


def number(w):
    need(w.isdigit() and str(int(w)) == w and int(w) <= 100000, f"{w!r} is not a number from 0 to 100000")


for _ in range(q):
    name, *a = line().split(" ")
    if name == "helper":
        need(len(a) == 3 and a[0] in ("a", "b") and a[2] in ("max", "twice", "mid", "tick"), "a helper")
        word(a[1])
    elif name == "set":
        need(len(a) == 2, "set")
        word(a[0])
        number(a[1])
    elif name == "drop":
        need(len(a) == 1, "drop")
        word(a[0])
    elif name == "rule":
        need(3 <= len(a) <= 42 and a[1] in ("a", "b"), "a rule of 1 to 40 words")
        word(a[0])
        for w in a[2:]:
            if w not in ("(", ")", ",", "+", "-", "<", ">", "=", "and", "or"):
                (number if w[0].isdigit() else word)(w)
        asked += 1
    else:
        need(name == "value" and len(a) == 1, "a command")
        word(a[0])
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
