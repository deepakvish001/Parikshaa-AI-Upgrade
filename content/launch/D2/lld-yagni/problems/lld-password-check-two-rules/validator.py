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
good = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
wide = good | set("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
pages = set()
asked = 0
for _ in range(q):
    a = line().split(" ")
    need(len(a) == 3 and a[0] in ("page", "check", "good"), "a command and two words")
    need(1 <= len(a[1]) <= 12 and set(a[1]) <= good, "a name")
    if a[0] == "page":
        need(a[2].isdigit() and 1 <= int(a[2]) <= 30, "least")
        pages.add(a[1])
    else:
        need(a[1] in pages, "an unknown page")
        need(1 <= len(a[2]) <= 30 and set(a[2]) <= wide, "a password")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
