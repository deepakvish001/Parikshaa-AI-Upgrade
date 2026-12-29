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


letters = "abcdefghijklmnopqrstuvwxyz"
def word(s):
    return 1 <= len(s) <= 12 and s[0] in letters and all(c in letters + "0123456789_-" for c in s)
def number(s, lo, hi):
    return s.isdigit() and lo <= int(s) <= hi
q = ints(1, 1, 2000)[0]
size = {"use": 1, "begin": 0, "save": 0, "cancel": 0, "deliver": 0, "waiting": 0, "set": 2, "note": 1, "get": 1, "line": 2, "direct": 2}
printed = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    printed += name not in ("use", "line")
    if name == "use":
        need(a[0] in ("1", "2"), "store 1 or 2")
    elif name == "line":
        need(a[0] in ("up", "down", "lost") and number(a[1], 0, 1000), "line")
    elif name == "direct":
        need(number(a[0], 1, 2000) and word(a[1]), "direct")
    elif a:
        need(word(a[0]) and (name != "set" or number(a[1], 1, 1000000)), "a name and a value")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
