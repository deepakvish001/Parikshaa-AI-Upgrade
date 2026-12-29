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
size = {"new": 0, "asked": 0, "tax": 2, "trail": 2, "free": 3, "percent": 4, "cess": 5}
def number(x, lo, hi):
    need(x.isdigit() and str(int(x)) == x and lo <= int(x) <= hi, "a number out of range")
def word(x):
    need(1 <= len(x) <= 10 and x.isascii() and x.isalpha() and x.islower(), "a name")
printed = 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in size and len(a) == size[command], "a command and its words")
    printed += command != "new"
    if command in ("tax", "trail"):
        word(a[0])
        number(a[1], 1, 1000000)
    elif a:
        if a[0] != "-":
            word(a[0])
        word(a[1])
        if command == "percent":
            word(a[2])
            number(a[3], 1, 50)
        else:
            number(a[2], 1, 1000000)
        if command == "cess":
            number(a[3], 0, 10000)
            need(a[4] in ("yes", "no"), "yes or no")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
