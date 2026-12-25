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


q = ints(1, 1, 6 * 10**4)[0]
inside, done, last, asked = {}, set(), 0, 0
def name(s):
    need(1 <= len(s) <= 10 and s.isalpha() and s.islower() and s.isascii(), "a station name is 1 to 10 small letters")
for i in range(q):
    p = line().split()
    need(len(p) > 0, "empty line")
    if p[0] == "avg":
        need(len(p) == 3, "avg from to")
        name(p[1]); name(p[2])
        need((p[1], p[2]) in done, "no finished ride for this pair")
        asked += 1
    else:
        need(p[0] in ("in", "out") and len(p) == 4, "in/out card station t")
        need(p[1].isdigit() and p[3].isdigit(), "card and t are numbers")
        c, t = int(p[1]), int(p[3])
        name(p[2])
        need(1 <= c <= 10**6 and last < t <= 10**9, "card or time out of range")
        last = t
        if p[0] == "in":
            need(c not in inside, "card is already inside")
            inside[c] = p[2]
        else:
            need(c in inside, "card is not inside")
            done.add((inside.pop(c), p[2]))
need(asked >= 1, "at least one avg")

need(AT == len(DATA), "extra lines at the end")
