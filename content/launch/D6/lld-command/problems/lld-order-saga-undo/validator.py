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
size = {"new": 1, "step": 4, "patient": 5, "run": 1, "cancel": 1, "retry": 1, "state": 1, "failed": 1, "stuck": 1, "diary": 0}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    asked += name != "new"
    need(name == "diary" or a[0] in ("o1", "o2", "o3"), "order")
    if len(a) > 1:
        need(1 <= len(a[1]) <= 8 and all("a" <= c <= "z" for c in a[1]), "name")
        need(all(len(x) == 1 and x in "012345" for x in a[2:]), "number")
        need(len(a) == 4 or a[4] != "0", "tries")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
