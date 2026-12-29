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
size = {"new": 0, "flip": 1, "count": 1, "remove": 1, "hide": 2, "keep": 2}
def number(x, hi):
    need(x.isdigit() and str(int(x)) == x and 1 <= int(x) <= hi, "a number out of range")
    return int(x)
def word(x):
    need(1 <= len(x) <= 10 and x.isascii() and x.isalnum() and x == x.lower(), "a word")
asked = 0
for _ in range(q):
    command, *a = line().split(" ")
    if command == "upto":
        need(len(a) >= 1, "a number")
        number(a[0], 100)
        a = a[1:]
    if command in ("run", "upto"):
        need(len(a) >= 2 and len(a) == 1 + number(a[0], 20), "k words")
        for x in a[1:]:
            word(x)
    else:
        need(command in size and len(a) == size[command], "a command and its words")
        if a:
            number(a[0], 100)
        if command == "hide":
            word(a[1])
        if command == "keep":
            number(a[1], 20)
    asked += command in ("run", "upto", "remove")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
