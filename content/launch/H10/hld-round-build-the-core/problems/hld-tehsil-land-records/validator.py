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


q = ints(1, 2, 3000)[0]
N, copies = ints(2, 1, 12)
need(copies in (1, 3, 5) and copies <= N, "copies")
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == {"read": 3, "save": 4, "look": 1}.get(w[0], 2), "words of the line")
    if w[0] in ("read", "save"):
        need(all(x.isalnum() for x in w[1:3]) and (w[0] == "read" or w[3] == "-" or w[3].isalnum()), "names")
    elif w[0] != "look":
        need(w[0] in ("die", "before", "after", "back") and w[1].isdigit() and int(w[1]) < N, "a node")

need(AT == len(DATA), "extra lines at the end")
