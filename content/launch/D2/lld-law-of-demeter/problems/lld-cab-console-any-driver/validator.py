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
size = {"driver": 3, "fleet": 2, "fee": 2, "left": 1, "asked": 1, "collected": 0, "refused": 0}
kinds, printed = {}, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(x.isdigit() and int(x) <= 100000 for x in a[1:]), "a number out of range")
    if name in ("driver", "fleet"):
        need(a[0] not in kinds and 0 < len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a new name")
        kinds[a[0]] = name
        continue
    printed += 1
    need(not a or a[0] in kinds, "an unknown name")
    need(name != "fee" or int(a[1]) >= 1, "a fee of at least 1")
    need(name != "asked" or kinds[a[0]] == "fleet", "asked is for fleet drivers")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
