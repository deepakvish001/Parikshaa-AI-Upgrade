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
def letters(s):
    return s.isascii() and s.isalpha()
for _ in range(q):
    w = line().split()
    need(w[1] in ("score", "notout", "junior"), "kind")
    if w[0] == "balls":
        need(len(w) == 4 and letters(w[2]) and len(w[2]) <= 10, "name")
        need(1 <= len(w[3]) <= 200 and all(c in "0123456" for c in w[3]), "digits")
    else:
        need(w[0] in ("card", "check") and len(w) == 3 and len(w[2]) <= 20, "line")
        need(all(c == ":" or (c.isascii() and c.isalnum()) for c in w[2]), "text")

need(AT == len(DATA), "extra lines at the end")
