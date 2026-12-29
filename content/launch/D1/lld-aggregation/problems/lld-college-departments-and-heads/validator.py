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
size = {"top": 2, "open": 3, "teacher": 1, "head": 2, "engage": 3, "who": 1, "path": 1, "hours": 1, "people": 1, "close": 1, "load": 1}
lines = made = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a name")
    need(name != "engage" or (a[2].isdigit() and 1 <= int(a[2]) <= 30), "hours")
    made += name in ("top", "open")
    lines += name in ("engage", "who", "path", "hours", "people", "load")
need(made <= 200, "too many departments")
need(lines > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
