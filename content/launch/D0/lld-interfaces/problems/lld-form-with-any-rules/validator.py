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
size = {"new": 0, "min": 2, "digits": 1, "extra": 1, "fresh": 1, "set": 2, "clear": 0, "check": 0}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(all(x.isascii() and x.isalnum() and x == x.lower() and len(x) <= 10 for x in rest), "a word")
    if name == "oneof":
        need(len(rest) >= 3 and rest[1].isdigit() and 1 <= int(rest[1]) <= 5 and len(rest) == 2 + int(rest[1]), "the words of oneof")
    else:
        need(name in size and len(rest) == size[name], "a command and its words")
        need(name != "min" or (rest[1].isdigit() and 1 <= int(rest[1]) <= 10), "least")
    asked += name == "check"
need(asked > 0, "there is no check")

need(AT == len(DATA), "extra lines at the end")
