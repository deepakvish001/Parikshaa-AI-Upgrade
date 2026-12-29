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
size = {"bus": 2, "truck": 2, "van": 3, "boat": 3, "cycle": 1, "new": 0, "arrive": 1, "leave": 1, "people": 1, "goods": 1, "power": 1, "can": 1, "asked": 0}
made, printed = set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in size and len(rest) == size[word], "a command and its words")
    numbers = rest if word in ("people", "goods", "power") else rest[1:]
    need(all(x.isdigit() and 1 <= int(x) <= 1000 for x in numbers), "a number out of range")
    if word in ("bus", "truck", "van", "boat", "cycle"):
        need(rest[0].isalnum() and rest[0] == rest[0].lower() and rest[0] not in made, "a new name")
        made.add(rest[0])
    else:
        printed += word != "new"
    need(word != "arrive" or rest[0] in made, "no such vehicle")
    need(word != "leave" or (rest[0].isalnum() and rest[0] == rest[0].lower()), "a name")
    need(word != "can" or rest[0] in ("board", "load", "charge"), "a capability")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
