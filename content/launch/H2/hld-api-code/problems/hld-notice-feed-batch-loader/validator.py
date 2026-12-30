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
ints(1, 1, 100)
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("set", "drop", "ask", "fail", "tick"), "an unknown word")
    need(len(w) in {"set": (3,), "drop": (2,), "ask": (3, 4), "fail": (2,), "tick": (1,)}[w[0]], "the wrong number of words")
    need(all(x.isalnum() and x.isascii() and len(x) <= 20 for x in w), "letters and digits only")
    if w[0] == "fail":
        need(w[1].isdigit() and 1 <= int(w[1]) <= 100, "k out of range")

need(AT == len(DATA), "extra lines at the end")
