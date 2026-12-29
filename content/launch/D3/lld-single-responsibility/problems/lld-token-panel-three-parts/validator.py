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
size = {"panel": 3, "take": 2, "call": 2, "board": 1, "served": 2}
asked = 0
made = set()
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(1 <= len(a[0]) <= 12 and a[0].isalnum() and a[0] == a[0].lower(), "panel name")
    if name == "panel":
        need(a[1] in ("arrival", "senior") and a[2].isdigit() and int(a[2]) <= 10, "line or size")
        made.add(a[0])
        continue
    need(a[0] in made, "a panel is made before it is used")
    if name == "take":
        need(a[1] in ("plain", "senior"), "kind")
    if name in ("call", "served"):
        need(a[1].isdigit() and 1 <= int(a[1]) <= 20, "counter")
    asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
