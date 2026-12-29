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
size = {"board": 1, "place": 4, "move": 2, "promote": 2, "at": 1, "show": 1, "same": 2, "painted": 0}
number = {"place": 3, "move": 1, "at": 0}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in w) for w in a), "a word")
    if name in number:
        s = a[number[name]]
        need(s.isdigit() and 1 <= int(s) <= 64, "a square")
    asked += name != "board"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
