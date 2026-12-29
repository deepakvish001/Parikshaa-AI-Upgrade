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


q = ints(1, 2, 2000)[0]
made, clock, asked = set(), 0, 0
for _ in range(q):
    p = line().split(" ")
    need(p[0] in ("guard", "right", "wrong", "left") and len(p) == (4 if p[0] == "guard" else 3), "a command and its parts")
    need(p[1] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in p[1]), "name")
    need(all(x.isdigit() for x in p[2:]), "numbers")
    a = [int(x) for x in p[2:]]
    if p[0] == "guard":
        need(1 <= a[0] <= 20 and 1 <= a[1] <= 10000, "limit or wait")
        made.add(p[1])
    else:
        need(p[1] in made, "no guard yet")
        need(clock <= a[0] <= 1000000, "the clock goes back")
        clock = a[0]
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
