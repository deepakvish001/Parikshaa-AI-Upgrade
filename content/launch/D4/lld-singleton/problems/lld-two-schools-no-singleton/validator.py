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


q = ints(1, 1, 1000)[0]
size = {"school": 2, "admit": 2, "pay": 4, "visitor": 3, "taken": 2, "owing": 1, "total": 1, "move": 3}
schools, asked = set(), 0
def number(text, lo, hi):
    need(text.isdigit() and lo <= int(text) <= hi, "a number out of range")
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    need(all(1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in rest), "a word")
    if name == "school":
        need(rest[0] not in schools, "a school made twice")
        schools.add(rest[0])
        number(rest[1], 0, 1000)
        continue
    asked += 1
    need(rest[0] in schools and (name != "move" or rest[2] in schools), "a school that is not made")
    if name in ("pay", "taken"):
        number(rest[1], 1, 5)
    if name in ("pay", "visitor"):
        number(rest[-1], 1, 1000)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
