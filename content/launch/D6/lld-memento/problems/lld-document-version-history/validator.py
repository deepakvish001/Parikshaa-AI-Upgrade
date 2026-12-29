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
size = {"write": 2, "erase": 1, "now": 0, "commit": 0, "rebuild": 1, "goto": 1, "drop": 1, "stored": 1, "size": 0, "reopen": 0}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("rebuild", "goto", "drop", "stored"):
        need(a[0].isdigit() and int(a[0]) <= 2000 and str(int(a[0])) == a[0], "a version number")
    else:
        need(all(1 <= len(x) <= 10 and all("a" <= c <= "z" for c in x) for x in a), "words of 1 to 10 letters")
    asked += name not in ("write", "reopen")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
