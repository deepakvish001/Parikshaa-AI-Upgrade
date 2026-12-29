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


q = ints(1, 1, 1000)[0]
size = {"set": 3, "say": 2, "put": 2, "run": 1, "undo": 1, "show": 0, "diary": 0}
own = [0] * 6
inner = [[0] * 6 for _ in range(6)]
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("show", "diary"):
        asked += 1
        continue
    need(a[0] in ("m1", "m2", "m3", "m4", "m5"), "macro")
    m = int(a[0][1])
    if name == "set":
        need(a[1] in ("red", "blue", "gold", "green") and a[2].isdigit() and int(a[2]) <= 100, "lamp or level")
        own[m] += 1
    elif name == "say":
        need(1 <= len(a[1]) <= 8 and all("a" <= c <= "z" for c in a[1]), "word")
        own[m] += 1
    elif name == "put":
        need(a[1] in ("m1", "m2", "m3", "m4") and int(a[1][1]) < m, "inner macro")
        inner[m][int(a[1][1])] += 1
    elif name == "run":
        total = [0] * 6
        for k in range(1, m + 1):
            total[k] = own[k] + sum(inner[k][n] * (1 + total[n]) for n in range(1, k))
        need(total[m] <= 2000, "a run is too long")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
