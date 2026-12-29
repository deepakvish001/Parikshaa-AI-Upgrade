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
songs = asked = 0
low = "abcdefghijklmnopqrstuvwxyz"
def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    if name == "add":
        need(len(a) == 2 and 1 <= len(a[0]) <= 12 and a[0] != "none" and all(c in low + "0123456789_-" for c in a[0]), "a song")
        number(a[1], 60)
        songs += 1
        continue
    need(name in ("walk", "take"), "a command")
    if name == "take":
        need(len(a) > 0, "k")
        number(a.pop(0), 20)
    need(a in (["forward"], ["backward"]) or (len(a) == 2 and a[0] in ("long", "letter")), "a kind of walk")
    if a[0] == "long":
        number(a[1], 60)
    if a[0] == "letter":
        need(len(a[1]) == 1 and a[1] in low, "one letter")
    asked += 1
need(songs <= 300, "too many songs")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
