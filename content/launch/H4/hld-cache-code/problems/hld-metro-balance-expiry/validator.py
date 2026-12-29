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
s = ints(2, 0, 1000)
need(s[0] >= 1 and s[1] <= 300, "life or spread out of range")
last = 0
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("put", "get", "sweep") and len(w) == {"put": 4, "get": 3, "sweep": 2}[w[0]], "put, get or sweep with its words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if len(w) > 2:
        need(1 <= len(w[2]) <= 8 and w[2].isalnum() and w[2].isascii() and w[2] == w[2].lower(), "a card is 1 to 8 small letters and digits")
    if len(w) > 3:
        need(w[3].isdigit() and int(w[3]) <= 5000, "a balance is 0 to 5000")

need(AT == len(DATA), "extra lines at the end")
