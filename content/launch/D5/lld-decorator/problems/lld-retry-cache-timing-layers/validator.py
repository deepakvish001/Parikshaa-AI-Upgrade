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
size = {"set": 2, "slow": 1, "fail": 1, "pass": 1, "client": 4, "stack": 5, "ask": 2, "counts": 1, "visits": 0}
made, asked = set(), 0
def word(s):
    need(1 <= len(s) <= 10 and all("a" <= c <= "z" for c in s), "a word of a-z")
def number(s, lo, hi):
    need(s.isdigit() and lo <= int(s) <= hi, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("set", "client", "stack", "ask", "counts"):
        word(a[0])
    if name == "set":
        number(a[1], 0, 1000000)
    elif name in ("slow", "pass"):
        number(a[0], 0, 1000)
    elif name == "fail":
        number(a[0], 0, 100)
    elif name in ("client", "stack"):
        if name == "stack":
            need(1 <= len(a[1]) <= 3 and all(c in "rct" for c in a[1]), "an order of r, c, t")
        number(a[-3], 1, 4)
        number(a[-2], 0, 1000)
        number(a[-1], 0, 1000)
        made.add(a[0])
    else:
        asked += 1
        if name != "visits":
            need(a[0] in made, "a client that was not made")
        if name == "ask":
            word(a[1])
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
