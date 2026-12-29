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
size = {"pc": 3, "use": 2, "power": 2, "cpu": 2, "memory": 2, "disk": 3, "wipe": 2, "boot": 1, "shutdown": 1}
made = set()
calls = 0


def word(w):
    need(1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w), "a word")


def number(w, lo, hi):
    need(w.isdigit() and lo <= int(w) <= hi, "a number out of range")


for i in range(q):
    p = line().split(" ")
    need(p[0] in size and len(p) == size[p[0]], "a command and its parts")
    need(i > 0 or p[0] == "pc", "the first command is a pc")
    if p[0] == "pc":
        word(p[1])
        number(p[2], 1, 4096)
        made.add(p[1])
    elif p[0] == "use":
        need(p[1] in made, "a computer that was not made")
    elif p[0] == "memory":
        number(p[1], 0, 4096)
    elif len(p) > 1:
        number(p[1], 0, 1)
        if p[0] == "disk":
            word(p[2])
    calls += p[0] in ("boot", "shutdown")
need(calls > 0, "nothing is called")

need(AT == len(DATA), "extra lines at the end")
