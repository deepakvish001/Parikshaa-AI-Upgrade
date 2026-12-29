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
size = {"tag": 1, "number": 0, "short": 1, "skip": 1, "twice": 0, "clear": 0, "build": 1, "write": 2}
marks = "abcdefghijklmnopqrstuvwxyz0123456789_-"
steps = twice = asked = 0
built = set()
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("tag", "skip", "build", "write"):
        need(1 <= len(a[0]) <= 10 and all("a" <= c <= "z" for c in a[0]), "a word of a-z")
    if name == "short":
        need(a[0].isdigit() and 1 <= int(a[0]) <= 30, "a limit")
    if name == "clear":
        steps = twice = 0
    steps += name in ("tag", "number", "short", "skip", "twice")
    twice += name == "twice"
    need(steps <= 8 and twice <= 2, "too many steps")
    if name == "build":
        built.add(a[0])
    if name == "write":
        need(a[0] in built, "a log that was not built")
        need(1 <= len(a[1]) <= 30 and all(c in marks for c in a[1]), "a text")
        asked += 1
need(asked > 0, "nothing is written")

need(AT == len(DATA), "extra lines at the end")
