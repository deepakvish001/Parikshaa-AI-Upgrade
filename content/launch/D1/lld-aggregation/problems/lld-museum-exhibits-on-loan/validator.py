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
size = {"piece": "w5", "price": "w5", "open": "wp", "show": "wwd", "move": "ww", "value": "w", "day": "d", "close": "w"}
top = {"5": 100000, "p": 50, "d": 1000}
lines = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == len(size[name]), "a command and its words")
    for x, k in zip(a, size[name]):
        if k == "w":
            need(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x), "a name")
        else:
            need(x.isdigit() and 1 <= int(x) <= top[k], "a number out of range")
    lines += name not in ("piece", "price")
need(lines > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
