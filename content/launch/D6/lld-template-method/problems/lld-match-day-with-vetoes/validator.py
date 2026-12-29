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
low = set("abcdefghijklmnopqrstuvwxyz")
def team(t):
    return 1 <= len(t) <= 10 and set(t) <= low
def num(t, lo, hi):
    return t.isdigit() and lo <= int(t) <= hi
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "play":
        need(len(a) >= 5 and team(a[0]) and team(a[1]) and a[0] != a[1], "two teams")
        need(num(a[2], 1, 5) and len(a) == 3 + 2 * int(a[2]), "the number of parts")
        need(all(num(x, 0, 50) for x in a[3:]), "goals")
    elif name == "points":
        need(len(a) == 1 and team(a[0]), "a team")
    elif name == "told":
        need(not a, "told stands alone")
    else:
        need(name == "kind" and len(a) >= 1, "a command")
        ok = (a in (["league"], ["knockout"])
              or (a[0] == "limit" and len(a) == 3 and num(a[1], 0, 5) and num(a[2], 1, 100))
              or (a[0] == "gate" and len(a) == 2 and team(a[1])))
        need(ok, "a kind")
    asked += name != "kind"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
