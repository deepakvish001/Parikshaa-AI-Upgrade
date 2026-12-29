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


q = ints(1, 1, 600)[0]
size = {"use": 1, "book": 4, "phone": 4, "move": 3, "cancel": 1, "day": 1, "raw": 0}
asked = 0
word = lambda w: 1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w)
hour = lambda w: w.isdigit() and str(int(w)) == w and int(w) <= 24
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "use":
        need(a[0] in ("memory", "rows"), "a store")
        continue
    asked += 1
    if name in ("book", "phone", "move"):
        need(hour(a[-2]) and hour(a[-1]), "hours")
        a = a[:-2]
    need(all(word(w) for w in a), "an id or a room")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
