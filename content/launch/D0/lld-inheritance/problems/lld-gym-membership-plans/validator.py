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
opened, asked = set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in ("plain", "student", "yearly", "trial", "setfee", "fee", "price", "describe"), "a command")
    need(len(rest) == (1 if word == "fee" else 2), "the parts of the command")
    name = rest[0]
    need(0 < len(name) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name), "a name")
    if word != "fee":
        need(rest[1].isdigit() and 1 <= int(rest[1]) <= (60 if word in ("price", "describe") else 10000), "a number out of range")
    if word in ("plain", "student", "yearly", "trial"):
        opened.add(name)
    need(name in opened, "a plan that is not open")
    asked += word in ("fee", "price", "describe")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
