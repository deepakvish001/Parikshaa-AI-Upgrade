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


q = ints(1, 2, 2001)[0]
s = ints(2, 0, 10**5)
need(s[0] <= 600, "wait is too long")
last, seen = 0, {}
def num(x, hi):
    need(x.isdigit() and int(x) <= hi, "a number is wrong or out of range")
    return int(x)
for _ in range(q - 1):
    w = line().split(" ")
    size = {"click": 6, "fraud": 4, "live": 3, "close": 2, "bill": 4}
    need(w[0] in size and len(w) == size[w[0]], "an unknown call or a wrong number of words")
    if w[0] in ("click", "close"):
        t = num(w[1], 10**6)
        need(t >= last, "the time goes back")
        last = t
    if w[0] == "click":
        need(num(w[5], 10**6) <= last, "a click from the future")
        need(w[2].isalnum() and w[3].isalnum() and w[4].isalpha(), "a name is wrong")
        need(seen.setdefault(w[2], w[3:]) == w[3:], "a repeat differs from its first click")
    elif w[0] == "fraud":
        need(num(w[2], 10**6) <= num(w[3], 10**6), "the span ends before it starts")
    elif w[0] == "live":
        num(w[2], 20000)
    elif w[0] == "bill":
        need(0 <= num(w[3], 20000) - num(w[2], 20000) <= 1440, "the minutes are out of order or too many")

need(AT == len(DATA), "extra lines at the end")
