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


letters = "abcdefghijklmnopqrstuvwxyz"
def word(s):
    return 1 <= len(s) <= 12 and s[0] in letters and all(c in letters + "0123456789_-" for c in s)
q = ints(1, 1, 300)[0]
size = {"new": 0, "start": 0, "stop": 1, "stopall": 0, "state": 1, "running": 0}
printed = 0
for _ in range(q):
    name, *a = line().split(" ")
    printed += name != "new"
    if name == "add":
        need(len(a) >= 3 and word(a[0]) and a[1].isdigit() and a[2].isdigit(), "a plug-in")
        needs = a[3:]
        need(int(a[1]) <= 9 and int(a[2]) <= 6 and len(needs) == int(a[2]), "fails and k")
        need(all(word(x) for x in needs) and len(set(needs)) == len(needs), "the needs")
    else:
        need(name in size and len(a) == size[name] and all(word(x) for x in a), "a command and its words")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
