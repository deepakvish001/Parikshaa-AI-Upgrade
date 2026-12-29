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
ints(1, 1, 10**9)
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("put", "get", "used") and len(w) == {"put": 4, "get": 2, "used": 1}[w[0]], "put, get or used with its words")
    for text in w[1:2] + w[3:]:
        need(1 <= len(text) <= 8 and text.isalnum() and text.isascii() and text == text.lower(), "a name or copy is 1 to 8 small letters and digits")
    if w[0] == "put":
        need(w[2].isdigit() and 1 <= int(w[2]) <= 2 * 10**9, "a size is 1 to 2 x 10^9")

need(AT == len(DATA), "extra lines at the end")
