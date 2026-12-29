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
s = ints(4, 1, 1000)
need(s[0] <= s[1] <= 200 and 10 <= s[3] <= 95, "settings out of range")
asked, back, last = set(), set(), 0
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 3 and w[0] in ("ask", "back") and w[1].isdigit() and w[2].isalnum(), "ask or back, a time and a name")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "ask":
        need(w[2] not in asked, "a name is used twice")
        asked.add(w[2])
    else:
        need(w[2] in asked and w[2] not in back, "an answer to nobody")
        back.add(w[2])
need(asked, "at least one ask")

need(AT == len(DATA), "extra lines at the end")
