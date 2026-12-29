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


q = ints(1, 1, 500)[0]
shape = {"house": "w", "rack": "wnn", "put": "wn", "available": "w", "damaged": "w", "show": "w",
         "reserve": "wwn", "pick": "w", "cancel": "w", "back": "wwnw"}
for i in range(q):
    name, *a = line().split(" ")
    need(name in shape and len(a) == len(shape[name]), "a command and its words")
    need(name == "house" or i > 0, "house comes first")
    for kind, x in zip(shape[name], a):
        if kind == "n":
            need(x.isdigit() and 1 <= int(x) <= 1000, "a number out of range")
        else:
            need(x.isalnum() and x == x.lower() and len(x) <= 10, "a word")
    need(name != "house" or a[0] in ("nearest", "fullest", "emptiest"), "walk")
    need(name != "back" or a[3] in ("good", "bad"), "good or bad")
need(q > 1, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
