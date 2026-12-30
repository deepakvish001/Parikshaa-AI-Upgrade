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


q = ints(1, 1, 4000)[0]
last = 0
for _ in range(q):
    w = line().split(" ")
    if w[0] in ("down", "lost"):
        need(len(w) == 1, "nothing after down or lost")
        continue
    need(len(w) == {"issue": 5, "check": 3, "cancel": 3}.get(w[0], 0) and w[1].isdigit(), "issue, check, cancel, down or lost")
    need(last <= int(w[1]) <= 10**6, "the day goes back or is too large")
    last = int(w[1])
    need(all(x.isalnum() for x in w[2:]), "names of letters and digits")
    if w[0] == "issue":
        need(w[4].isdigit() and 1 <= int(w[4]) <= 365, "days")

need(AT == len(DATA), "extra lines at the end")
