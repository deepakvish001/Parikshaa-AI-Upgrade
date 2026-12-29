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
size = {"greeter": 1, "counter": 1, "door": 1, "mirror": 1, "hooks": 1, "save": 1, "start": 0, "stop": 0}
made = set()
for _ in range(q):
    what, *rest = line().split(" ")
    need(what in size and len(rest) == size[what], "a command and its words")
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w) for w in rest), "a word")
    if what == "hooks":
        need(rest[0] in made, "the plug-in has not been added")
    elif what not in ("save", "start", "stop"):
        made.add(rest[0])
need(len(made) <= 40, "too many names")

need(AT == len(DATA), "extra lines at the end")
