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
size = {"mark": 3, "average": 1, "way": 3, "send": 2}
asked = 0
ways = {"day": 0, "night": 0}
word = lambda w: 1 <= len(w) <= 12 and w.isalnum() and w == w.lower()
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name] and all(word(w) for w in a), "a command and its words")
    if name in ("way", "send"):
        need(a[0] in ways, "office")
    if name == "way":
        ways[a[0]] += 1
        need(ways[a[0]] <= 10 and a[2].isdigit() and int(a[2]) <= 2000, "ways or limit")
    if name == "mark":
        need(a[2].isdigit() and int(a[2]) <= 100, "mark")
    asked += name in ("average", "send")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
