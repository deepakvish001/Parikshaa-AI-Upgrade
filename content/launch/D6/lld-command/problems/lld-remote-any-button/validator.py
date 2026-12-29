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
size = {"on": 3, "off": 3, "louder": 3, "press": 2, "diary": 0}
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "diary":
        continue
    need(a[0] in ("a", "b") and len(a[1]) == 1 and a[1].isdigit(), "remote or button")
    if name in ("on", "off"):
        need(1 <= len(a[2]) <= 10 and all("a" <= c <= "z" for c in a[2]), "lamp")
    if name == "louder":
        need(a[2].isdigit() and 1 <= int(a[2]) <= 20, "step")

need(AT == len(DATA), "extra lines at the end")
