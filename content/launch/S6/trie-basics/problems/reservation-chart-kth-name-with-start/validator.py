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


q = ints(1, 1, 40000)[0]
asked = 0
for _ in range(q):
    part = line().split(" ")
    need(part[0] in ("add", "ask") and len(part) == (2 if part[0] == "add" else 3), "a line is add s or ask p k")
    w = part[1]
    need(1 <= len(w) <= 10 and w.isalpha() and w.islower() and w.isascii(), "1 to 10 lowercase letters")
    if part[0] == "ask":
        asked += 1
        need(part[2].isdigit() and 1 <= int(part[2]) <= 40000, "k from 1 to 40000")
need(asked >= 1, "at least one ask")

need(AT == len(DATA), "extra lines at the end")
