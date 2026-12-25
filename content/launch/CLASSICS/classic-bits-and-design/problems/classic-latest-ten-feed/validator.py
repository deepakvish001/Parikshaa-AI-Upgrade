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


n, q = ints(2, 1, 10**5)
need(q <= 50000, "too many events")
follows, looks = {}, 0
for _ in range(q):
    e = [int(x) for x in line().split()]
    need(len(e) >= 2 and 1 <= e[0] <= 4, "bad event")
    need(len(e) == (3 if e[0] in (2, 3) else 2), "bad length")
    need(all(1 <= x <= n for x in e[1:]), "student out of range")
    if e[0] == 2 and e[1] != e[2]:
        follows.setdefault(e[1], set()).add(e[2])
        need(len(follows[e[1]]) <= 100, "follows too many")
    elif e[0] == 3:
        follows.get(e[1], set()).discard(e[2])
    elif e[0] == 4:
        looks += 1
need(looks >= 1, "no look")

need(AT == len(DATA), "extra lines at the end")
