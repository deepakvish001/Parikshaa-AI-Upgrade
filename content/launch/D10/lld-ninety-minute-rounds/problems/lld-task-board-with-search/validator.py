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
good = set("abcdefghijklmnopqrstuvwxyz0123456789_")
size = {"column": 2, "limit": 2, "move": 2, "tasks": 1, "history": 1, "word": 2, "in": 2, "longer": 2, "both": 3, "search": 1}
number = {"column": (1, 1000), "limit": (1, 1000), "longer": (0, 8)}
kept, said = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name == "add" or name in size, "a command")
    need(all(1 <= len(w) <= 12 and set(w) <= good for w in a), "a word")
    if name == "add":
        need(len(a) >= 4 and a[2].isdigit() and 1 <= int(a[2]) <= 8 and len(a) == 3 + int(a[2]), "a title of k words")
    else:
        need(len(a) == size[name], "the words of a command")
    if name in number:
        need(a[1].isdigit() and number[name][0] <= int(a[1]) <= number[name][1], "a number out of range")
    if name == "both":
        need(a[1] in kept and a[2] in kept, "a filter that is not kept")
    if name == "search":
        need(a[0] in kept, "a filter that is not kept")
    if name in ("word", "in", "longer", "both"):
        kept.add(a[0])
    else:
        said += 1
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
