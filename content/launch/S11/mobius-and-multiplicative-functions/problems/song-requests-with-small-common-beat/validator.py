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


q = ints(1, 1, 50000)[0]
have = {}
asked = 0
for _ in range(q):
    row = line().split()
    need(len(row) >= 2 and all(s.isdigit() for s in row), "numbers")
    v = [int(s) for s in row]
    need(v[0] in (1, 2, 3), "event kind")
    need(len(v) == (3 if v[0] == 3 else 2), "event size")
    need(all(1 <= y <= 100000 for y in v[1:]), "ranges")
    if v[0] == 1:
        have[v[1]] = have.get(v[1], 0) + 1
    elif v[0] == 2:
        need(have.get(v[1], 0) > 0, "removes a song that is not there")
        have[v[1]] -= 1
    else:
        asked += 1
need(asked > 0, "at least one request")

need(AT == len(DATA), "extra lines at the end")
