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


q = ints(1, 3, 2001)[0]
size, n = ints(2, 1, 1013)
need(size in (101, 503, 1013) and n <= 20, "size or n")
need(q >= n + 2, "no question")
def word(w):
    need(1 <= len(w) <= 8 and w.isascii() and w.isalnum() and w == w.lower(), "a name of 1 to 8 letters or digits")
names = set()
for _ in range(n):
    w = line().split(" ")
    need(len(w) == 2 and w[1].isdigit() and 1 <= int(w[1]) <= 40, "a name and its points")
    word(w[0])
    need(w[0] not in names, "a name is used twice")
    names.add(w[0])
for _ in range(q - 1 - n):
    w = line().split(" ")
    need(len(w) == 2 and w[0] in ("find", "share"), "find or share")
    word(w[1])
    need(w[0] == "find" or w[1] in names, "a share of nobody")

need(AT == len(DATA), "extra lines at the end")
