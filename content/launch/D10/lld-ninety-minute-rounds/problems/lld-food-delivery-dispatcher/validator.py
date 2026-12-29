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
good = set("abcdefghijklmnopqrstuvwxyz0123456789_")
numbers = {"rider": 2, "order": 4, "delivered": 0, "cancel": 0, "rest": 0, "back": 0, "status": 0}
said = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name in ("nearest", "fewest", "log"):
        need(not a, "a word too many")
    elif name == "mixed":
        need(len(a) == 1 and a[0].isdigit() and int(a[0]) <= 1000, "a weight")
    else:
        need(name in numbers and len(a) == 1 + numbers[name], "a command and its words")
        need(1 <= len(a[0]) <= 12 and set(a[0]) <= good, "a name")
        need(all(w.isdigit() and int(w) <= 1000 for w in a[1:]), "a place")
    said += name not in ("nearest", "fewest", "mixed")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
