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
calls = 0
for i in range(q):
    p = line().split(" ")
    need(i > 0 or p[0] == "hall", "the first command is a hall")
    need(p[0] in ("hall", "start", "stop", "lights", "projector", "sound"), "an unknown command")
    need(len(p) == (2 if p[0] in ("hall", "start", "lights") else 1), "the parts of a command")
    if p[0] in ("hall", "start"):
        need(1 <= len(p[1]) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in p[1]), "a word")
    if p[0] == "lights":
        need(p[1].isdigit() and int(p[1]) <= 100, "level")
    calls += p[0] in ("start", "stop")
need(calls > 0, "nothing is started or stopped")

need(AT == len(DATA), "extra lines at the end")
