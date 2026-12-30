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
s = ints(3, 1, 10**5)
need(s[1] <= 1000 and s[2] <= 500, "life or limit out of range")
last, there, begun = 0, set(), False
sizes = {"have": 3, "look": 3, "open": 4, "close": 3}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in sizes and len(w) == sizes[w[0]] and all(x.isalnum() for x in w), "have, look, open or close with its words")
    if w[0] == "have":
        need(not begun, "a have line after the first look, open or close")
        pin = w[1]
    else:
        begun = True
        need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
        last, pin = int(w[1]), w[2]
    need(pin.isdigit() and str(int(pin)) == pin and 100000 <= int(pin) <= 999999, "a PIN is 100000 to 999999")
    if w[0] in ("have", "open"):
        need(pin not in there and w[-1] != "unknown", "this PIN is there already, or the office is called unknown")
        there.add(pin)
    if w[0] == "close":
        need(pin in there, "nothing to close")
        there.remove(pin)

need(AT == len(DATA), "extra lines at the end")
