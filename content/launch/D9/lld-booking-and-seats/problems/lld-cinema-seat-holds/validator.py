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
form = {"new": "n", "wallet": "wn", "show": "w", "seats": "wwnn", "hold": "wwnn", "pay": "nn", "release": "nn", "free": "wwn"}
top = {"new": [60], "wallet": [100000], "show": [], "seats": [1000, 40], "hold": [5000, 10], "pay": [2000, 5000], "release": [2000, 5000], "free": [5000]}
last, asked = 0, 0
for i in range(q):
    name, *w = line().split(" ")
    need(name in form and (i > 0 or name == "new"), "a command, the first is new")
    f, more = form[name], w[len(form[name]):]
    need(len(w) >= len(f) and (name == "hold" or not more), "the parts of a command")
    a = []
    for t, x in zip(f, w):
        if t == "w":
            need(1 <= len(x) <= 10 and x.isascii() and x.isalpha() and x.islower(), "a name")
        else:
            need(x.isdigit() and str(int(x)) == x, "a whole number")
            a.append(int(x))
    at = {"hold": 0, "pay": 1, "release": 1, "free": 0}.get(name)
    need(all((0 if j == at else 1) <= x <= top[name][j] for j, x in enumerate(a)), "a number out of range")
    if name == "new":
        last = 0
    if at is not None:
        need(a[at] >= last, "the time never goes back")
        last = a[at]
    if name == "hold":
        need(len(more) == a[1] and len(set(more)) == a[1], "k different seats")
        need(all(x.isdigit() and str(int(x)) == x and 1 <= int(x) <= 1000 for x in more), "a seat number")
    asked += name not in ("new", "wallet")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
