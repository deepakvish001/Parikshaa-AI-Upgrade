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


q = ints(1, 2, 3001)[0]
s = ints(3, 0, 10**6)
need(2 <= s[1] <= 33 and 1 <= s[2] <= 6, "size or length out of range")
last = 0
def word(t):
    return 1 <= len(t) <= 12 and t.isascii() and t.isalnum()
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == {"new": 5, "name": 6, "open": 3}.get(w[0], 0), "new, name or open with its words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    need(word(w[-1]), "a bad name, code or number")
    if w[0] != "open":
        need(word(w[2]) and w[3][0] == "b" and w[3][1:].isdigit(), "a bad request or target")
        need(w[4].isdigit() and 1 <= int(w[4]) <= 10**6, "life out of range")

need(AT == len(DATA), "extra lines at the end")
