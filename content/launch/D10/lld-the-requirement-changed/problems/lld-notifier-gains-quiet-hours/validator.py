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
last = [0]
def word(s):
    need(s and all(c.isdigit() or c in "abcdefghijklmnopqrstuvwxyz_-" for c in s), "a name")
def num(s, lo, hi):
    need(s.isdigit() and str(int(s)) == s and lo <= int(s) <= hi, "a number out of range")
def minute(s):
    num(s, last[0], 100000)
    last[0] = int(s)
size = {"follow": 2, "unfollow": 2, "quiet": 3, "digest": 2, "every": 2, "waiting": 1, "tick": 1, "publish": 3, "urgent": 3}
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("tick", "publish", "urgent"):
        minute(a[0])
        for w in a[1:]:
            word(w)
        continue
    word(a[0])
    if name in ("follow", "unfollow"):
        word(a[1])
    elif name == "every":
        num(a[1], 2, 1000)
    elif name in ("quiet", "digest"):
        for w in a[1:]:
            num(w, 0, 1439)
        need(name == "digest" or a[1] != a[2], "from and to are the same")

need(AT == len(DATA), "extra lines at the end")
