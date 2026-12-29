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


q = ints(1, 1, 300)[0]
size = {"menu": 3, "dish": 4, "combo": 5, "show": 2}

def word(w):
    need(1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_" for c in w), "a name")

for _ in range(q):
    p = line().split(" ")
    need(p[0] in size and len(p) == size[p[0]], "a command and its words")
    if p[1] != "-":
        names = p[1].split("/")
        need(len(names) <= 20, "a path too long")
        for w in names:
            word(w)
    if len(p) > 2:
        word(p[2])
    if len(p) > 3:
        need(p[3].isdigit() and 1 <= int(p[3]) <= 1000, "price")
    if len(p) > 4:
        word(p[4])

need(AT == len(DATA), "extra lines at the end")
