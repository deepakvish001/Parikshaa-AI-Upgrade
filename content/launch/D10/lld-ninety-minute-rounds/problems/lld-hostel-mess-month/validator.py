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
shape = {"mess": "nn", "dish": "wn", "price": "wn", "join": "wwn", "menu": "nw", "vote": "wnw", "close": "n",
         "leave": "wnn", "back": "w", "night": "", "sheet": "w", "bill": "w"}
for i in range(q):
    name, *a = line().split(" ")
    need(name in shape and len(a) == len(shape[name]), "a command and its words")
    need((name == "mess") or i > 0, "mess comes first")
    for kind, x in zip(shape[name], a):
        need(x.isdigit() if kind == "n" else x.isalnum() and x.islower() and len(x) <= 10, "a word or a number")
    n = [int(x) for x in a if x.isdigit()]
    if name == "mess":
        need(1 <= n[0] <= 60 and 1 <= n[1] <= 10, "days or least")
    elif name in ("dish", "price"):
        need(1 <= n[0] <= 500, "price")
    elif name == "join":
        need(a[1] in ("full", "less", "cap"), "plan")
        need(n[0] == 0 if a[1] == "full" else 1 <= n[0] <= (100 if a[1] == "less" else 500), "plan number")
    else:
        need(all(0 <= x <= 70 for x in n), "day")
need(q > 1, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
