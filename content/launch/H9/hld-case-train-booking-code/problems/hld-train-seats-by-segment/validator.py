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
s = ints(4, 1, 1000)
need(s[0] <= 100 and 2 <= s[1] <= 20, "seats or stops out of range")
last = 0
sizes = {"hold": 5, "pay": 3, "cancel": 3, "count": 4}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in sizes and len(w) == sizes[w[0]] and w[1].isdigit(), "a known word, a time and its values")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] != "count":
        need(w[2].isalnum(), "a name of letters and digits")
    if w[0] in ("hold", "count"):
        need(w[-2].isdigit() and w[-1].isdigit() and int(w[-2]) < int(w[-1]) < s[1], "stops out of order or out of range")

need(AT == len(DATA), "extra lines at the end")
