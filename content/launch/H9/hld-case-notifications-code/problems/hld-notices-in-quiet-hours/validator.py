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


q = ints(1, 2, 1501)[0]
s = ints(2, 1, 60)
need(s[0] <= 10, "cap out of range")
last, asked = 0, 0
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "choose":
        need(len(w) == 5 and w[1].isalnum() and w[2] in ("on", "off"), "choose: a user, on or off, two minutes")
        need(all(x.isdigit() and int(x) <= 1439 for x in w[3:]), "a minute of the day out of range")
        continue
    if w[0] in ("down", "up"):
        need(len(w) == 2 and w[1] in ("A", "B"), "provider A or B")
        continue
    asked += 1
    need(w[0] in ("take", "run") and len(w) == (5 if w[0] == "take" else 3), "take or run with its words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**5, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "take":
        need(w[2].isalnum() and w[3].isalnum() and w[4] in ("otp", "offer"), "take: an id, a user, otp or offer")
    else:
        need(w[2].isdigit() and 1 <= int(w[2]) <= 1000, "room out of range")
need(asked > 0, "no take and no run")

need(AT == len(DATA), "extra lines at the end")
