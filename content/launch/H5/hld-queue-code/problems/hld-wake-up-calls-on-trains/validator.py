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
last = 0
for _ in range(q):
    w = line().split(" ")
    need(w[0] in ("book", "cancel", "due", "wait"), "an unknown command")
    need(len(w) == {"book": 4, "cancel": 3, "due": 3, "wait": 2}[w[0]], "a wrong number of words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] in ("book", "cancel"):
        need(w[2].isalnum(), "a seat of letters and digits")
    if w[0] == "book":
        need(w[3].isdigit() and int(w[3]) <= 10**6, "a call time out of range")
    if w[0] == "due":
        need(w[2].isdigit() and 1 <= int(w[2]) <= 100, "a limit out of range")

need(AT == len(DATA), "extra lines at the end")
