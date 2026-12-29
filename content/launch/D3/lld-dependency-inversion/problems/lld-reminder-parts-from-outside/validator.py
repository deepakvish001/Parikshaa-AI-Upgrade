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
size = {"wait": 1, "remind": 3, "cancel": 1, "tick": 0, "off": 1, "on": 1, "slow": 1, "restart": 0}
word = lambda s: 1 <= len(s) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in s)
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(word(x) for x in a), "words")
    if name in ("wait", "slow", "cancel"):
        need(a[0].isdigit(), "a number")
        need(int(name == "cancel") <= int(a[0]) <= (2000 if name == "cancel" else 1000), "a number out of range")
    if name == "remind":
        need(a[1].isdigit() and int(a[1]) <= 1000, "minutes")
    asked += name in ("remind", "cancel", "tick")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
