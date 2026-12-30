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


q = ints(1, 3, 3002)[0]
s = ints(3, 1, 1000)
need(s[0] < s[1] and s[2] <= 10, "suspect below down, back at most 10")
rooms = line().split(" ")
need(1 <= len(rooms) <= 20 and len(set(rooms)) == len(rooms) and all(r.isalnum() for r in rooms), "1 to 20 different names")
last = 0
for _ in range(q - 2):
    w = line().split(" ")
    need((w[0] == "beat" and len(w) == 4) or (w[0] == "ask" and len(w) == 3), "beat or ask")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    need(w[2] in rooms, "an unknown room")
    if w[0] == "beat":
        need(w[3].isdigit() and int(w[3]) <= last, "sent after it arrived")

need(AT == len(DATA), "extra lines at the end")
