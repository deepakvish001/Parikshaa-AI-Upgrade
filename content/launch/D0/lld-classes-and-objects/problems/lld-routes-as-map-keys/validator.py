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


import re
q = ints(1, 1, 2000)[0]
size = {"extend": 3, "back": 2, "stops": 1, "same": 2, "fare": 2, "ask": 1, "fares": 0}
stops, asked = {}, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(all(re.fullmatch("[a-z0-9_-]+", w) for w in a), "a word")
    if name == "make":
        need(len(a) > 2 and a[1].isdigit() and 1 <= int(a[1]) <= 8 and len(a) == 2 + int(a[1]), "k and k stops")
    else:
        need(name in size and len(a) == size[name], "a command and its words")
    if name in ("make", "extend", "back"):
        need(a[0] not in stops, "an id used twice")
        need(name == "make" or a[1] in stops, "a route that was not made")
        stops[a[0]] = int(a[1]) if name == "make" else stops[a[1]] + (name == "extend")
        need(stops[a[0]] <= 50, "too many stops")
    elif name != "fares":
        need(a[0] in stops and (name != "same" or a[1] in stops), "a route that was not made")
    if name == "fare":
        need(a[1].isdigit() and 1 <= int(a[1]) <= 10000, "an amount out of range")
    asked += name in ("stops", "same", "ask", "fares")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
