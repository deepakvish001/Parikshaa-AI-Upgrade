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


n = ints(1, 1, 50000)[0]
alive = set()
asked = 0
for i in range(1, n + 1):
    parts = line().split()
    need(parts and parts[0] in ("+", "-", "?"), "unknown event")
    if parts[0] == "-":
        need(len(parts) == 2 and int(parts[1]) in alive, "no such hanging lamp")
        alive.remove(int(parts[1]))
        continue
    need(len(parts) == 3, "a point needs two numbers")
    x, y = int(parts[1]), int(parts[2])
    need(abs(x) <= 100000 and abs(y) <= 100000, "point out of range")
    if parts[0] == "+":
        need(x or y, "a lamp above the pillar")
        alive.add(i)
    else:
        asked += 1
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
