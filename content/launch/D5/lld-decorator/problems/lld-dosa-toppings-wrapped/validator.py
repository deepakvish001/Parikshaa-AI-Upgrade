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
size = {"dosa": 3, "special": 1, "board": 1, "top": 4, "family": 2, "price": 1, "label": 1}
def word(s):
    need(1 <= len(s) <= 10 and all("a" <= c <= "z" for c in s), "a name of a-z")
def cost(s):
    need(s.isdigit() and 1 <= int(s) <= 1000, "a cost")
depth, asked = {}, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "board":
        cost(a[0])
        continue
    word(a[0])
    if name == "dosa":
        word(a[1])
        cost(a[2])
        depth[a[0]] = 0
    elif name == "special":
        depth[a[0]] = 0
    elif name in ("top", "family"):
        need(a[1] in depth and depth[a[1]] < 20, "a dish that was made, not too deep")
        if name == "top":
            word(a[2])
            cost(a[3])
        depth[a[0]] = depth[a[1]] + 1
    else:
        need(a[0] in depth, "a dish that was made")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
