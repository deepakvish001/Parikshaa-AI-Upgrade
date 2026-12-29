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
size = {"quiz": 2, "say": 1, "try": 2, "all": 2, "again": 1}
made = asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "quiz":
        need(1 <= len(a[0]) <= 30 and set(a[0]) <= set("abcd"), "a key")
        need(a[1].isdigit() and 1 <= int(a[1]) <= 9, "lives")
        made += 1
    elif name == "say":
        need(a[0] in ("en", "hi", "code"), "a presenter")
    else:
        need(a[0].isdigit() and 1 <= int(a[0]) <= made, "a quiz that is made")
        need(name == "again" or a[1] in list("abcd"), "a letter")
        asked += 1
need(asked > 0, "nothing is shown")

need(AT == len(DATA), "extra lines at the end")
