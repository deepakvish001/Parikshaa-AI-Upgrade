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
def number(s, hi):
    return s.isdigit() and 1 <= int(s) <= hi
q = ints(1, 1, 1000)[0]
size = {"new": 0, "log": 2, "stop": 3, "break": 3, "again": 1, "cancel": 1, "emit": 1, "failures": 0}
printed, made = 0, False
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    printed += name != "new"
    if name in ("log", "stop", "break"):
        made = True
        need(word(a[0]) and number(a[1], 9) and all(word(x) for x in a[2:]), "a handler")
    elif name == "again":
        need(made and number(a[0], 9), "again needs a handler and a priority")
    elif name == "cancel":
        need(number(a[0], 1000), "id")
    elif name == "emit":
        need(word(a[0]), "a word")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
