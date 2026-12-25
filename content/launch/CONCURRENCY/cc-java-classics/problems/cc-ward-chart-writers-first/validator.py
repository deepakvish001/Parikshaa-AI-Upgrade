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


q = ints(1, 1)[0]
need(q <= 16, "too many events")
people, inside, rw, ww = [], set(), set(), []
for _ in range(q):
    t = line().split()
    if t in (["R"], ["W"]):
        people.append(t[0])
        if t[0] == "R":
            rw.add(len(people))
        else:
            ww.append(len(people))
    else:
        need(len(t) == 2 and t[0] in ("L", "X"), "unknown event")
        p = int(t[1])
        if t[0] == "L":
            need(p in inside, "that person is not inside")
            inside.remove(p)
        else:
            need(p in ww, "that writer is not waiting")
            ww.remove(p)
    if not any(people[x - 1] == "W" for x in inside):
        if ww:
            if not inside:
                inside.add(ww.pop(0))
        else:
            inside |= rw
            rw = set()

need(AT == len(DATA), "extra lines at the end")
