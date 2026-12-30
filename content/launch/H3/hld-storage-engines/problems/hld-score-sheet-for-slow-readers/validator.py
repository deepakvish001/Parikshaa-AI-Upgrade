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
live, players = set(), set()


def name_ok(x):
    return 1 <= len(x) <= 8 and all("a" <= c <= "z" or "0" <= c <= "9" for c in x)


for _ in range(q):
    w = line().split(" ")
    if w[0] == "save":
        need(len(w) > 1, "an empty save")
        now = set()
        for e in w[1:]:
            p, eq, s = e.partition("=")
            need(eq == "=" and name_ok(p) and s.isdigit() and str(int(s)) == s and int(s) <= 1000, "a bad score")
            need(p not in now, "a player twice in one save")
            now.add(p)
        players |= now
    elif w[0] == "open":
        need(len(w) == 2 and name_ok(w[1]) and w[1] not in live, "open for an open reader")
        live.add(w[1])
        need(len(live) <= 100, "too many readers")
    elif w[0] == "read":
        need(len(w) == 3 and w[1] in live and name_ok(w[2]), "a bad read")
        players.add(w[2])
    elif w[0] == "close":
        need(len(w) == 2 and w[1] in live, "close for nobody")
        live.remove(w[1])
    else:
        need(w[0] == "kept" and len(w) == 2 and name_ok(w[1]), "an unknown line")
        players.add(w[1])
need(len(players) <= 50, "too many players")

need(AT == len(DATA), "extra lines at the end")
