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
size = {"simple": 1, "copy": 1, "office": 1, "can": 1, "print": 2, "scan": 2, "fax": 3}
made, asked = set(), 0
for _ in range(q):
    what, *rest = line().split(" ")
    need(what in size and len(rest) == size[what], "a command and its words")
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w) for w in rest), "a word")
    if what in ("simple", "copy", "office"):
        made.add(rest[0])
    else:
        need(rest[0] in made, "the machine has not been made")
        need(what != "fax" or rest[2].isdigit(), "the number")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
