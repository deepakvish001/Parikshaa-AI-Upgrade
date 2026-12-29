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
word = lambda x: re.fullmatch(r"[a-z0-9_-]+", x) and not x.startswith("guest")
hall, rushes, said = False, 0, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in ("hall", "poor", "broken", "book", "show", "rush"), "a command")
    need(all(word(x) or (x == "/" and name == "rush") for x in a), "a name")
    if name == "hall":
        need(1 <= len(a) <= 12 and len(set(a)) == len(a), "1 to 12 different seats")
        hall = True
    elif name in ("poor", "broken"):
        need(len(a) == 1, "one person")
    elif name == "book":
        need(hall and 2 <= len(a) <= 13, "a hall, a person and 1 to 12 seats")
    elif name == "show":
        need(hall and not a, "a hall")
    else:
        rushes += 1
        groups = [g.split() for g in " ".join(a).split("/")]
        need(2 <= len(groups) <= 5 and all(1 <= len(g) <= 6 and len(set(g)) == len(g) for g in groups), "the groups")
        need(len(set(sum(groups, []))) <= 12, "at most 12 seats in a rush")
        share = {bool(set(g) & set(h)) for i, g in enumerate(groups) for h in groups[:i]}
        need(len(share) == 1, "all groups share a seat, or none do")
    said += name in ("book", "show", "rush")
need(rushes <= 10, "at most 10 rushes")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
