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


q = ints(1, 1, 10000)[0]
last = 0
def word(t, most):
    return 1 <= len(t) <= most and t.isascii() and t.isalnum() and t == t.lower()
def num(t, lo, hi):
    return t.isdigit() and lo <= int(t) <= hi
for _ in range(q):
    w = line().split(" ")
    need(len(w) == {"add": 6, "open": 3, "keep": 4, "sweep": 2}.get(w[0], 0), "add, open, keep or sweep with its words")
    need(num(w[1], last, 10**6), "the time goes back or is too large")
    last = int(w[1])
    need(w[0] == "sweep" or word(w[2], 10), "a bad name")
    if w[0] == "add":
        need(word(w[3], 30) and w[3].isalpha(), "a bad text")
        need(num(w[4], 1, 10**6) and num(w[5], 0, 100), "life or views out of range")
    if w[0] == "keep":
        need(num(w[3], 1, 10**6), "life out of range")

need(AT == len(DATA), "extra lines at the end")
