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


head = line().split(" ")
need(len(head) == 4 and all(x.isdigit() for x in head), "four numbers")
q, per_km, free_from, percent = map(int, head)
need(1 <= q <= 600 and per_km <= 100 and 1 <= free_from <= 10000 and percent <= 100, "the first line")
shape = {"restaurant": "wn", "rider": "w", "dish": "wwp", "undish": "ww", "add": "wwwm", "total": "w", "clear": "w",
         "place": "w", "cook": "i", "pickup": "i", "deliver": "i", "cancel": "i", "status": "i", "bill": "i",
         "earned": "", "flatfee": "n", "rule": "n", "kind": "n"}
limits = {"n": (0, 100), "p": (1, 10000), "m": (1, 20), "i": (1, 600)}
places = set()
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in shape and len(a) == len(shape[name]), "a command and its parts")
    for kind, x in zip(shape[name], a):
        if kind == "w":
            need(1 <= len(x) <= 12 and x.isascii() and x.isalpha() and x.islower(), "a name")
        else:
            lo, hi = limits[kind]
            need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
    if name == "restaurant":
        places.add(a[0])
    if name in ("dish", "undish"):
        need(a[0] in places, "a restaurant that was not added")
    asked += name not in ("dish", "clear", "flatfee", "rule", "kind")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
