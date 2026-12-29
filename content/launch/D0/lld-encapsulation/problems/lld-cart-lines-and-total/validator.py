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
size = {"add": 3, "change": 2, "remove": 1, "total": 0, "lines": 0, "edit": 2, "empty": 0, "mine": 0}
letters = "abcdefghijklmnopqrstuvwxyz0123456789_-"
seen, asked = set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its parts")
    words = rest[:1] if name in ("add", "change", "remove") else []
    for w in words:
        need(1 <= len(w) <= 20 and all(c in letters for c in w), "a name")
        seen.add(w)
    need(all(x.isdigit() and x == str(int(x)) for x in rest[len(words):]), "whole numbers")
    a = [int(x) for x in rest[len(words):]]
    need(name != "add" or (1 <= a[0] <= 100000 and 1 <= a[1] <= 30), "price or quantity")
    need(name != "change" or a[0] <= 30, "quantity")
    need(name != "edit" or (1 <= a[0] <= 40 and a[1] <= 30), "an edit")
    asked += name not in ("edit", "empty")
need(len(seen) <= 40, "too many names")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
