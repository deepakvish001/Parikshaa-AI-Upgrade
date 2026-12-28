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


t = ints(1, 1, 60)[0]
total = 0


def hours(v):
    need(abs(float(v)) <= 50, "hours from -50 to 50")


for _ in range(t):
    first = line().split()
    need(len(first) == 3, "d lam e")
    d, lam, e = int(first[0]), float(first[1]), int(first[2])
    need(1 <= d <= 150 and 1 <= e <= 2400 and 0.5 <= lam <= 100, "sizes")
    total += d * e
    live, number, asks = set(), 0, 0
    for _ in range(e):
        word, *rest = line().split()
        need(word in ("add", "remove", "fix", "ask"), "an event")
        if word == "add":
            number += 1
            live.add(number)
            hours(rest[0])
            rest = rest[1:]
        if word in ("add", "ask"):
            need(len(rest) == d and all(-5 <= int(v) <= 5 for v in rest), "d whole numbers from -5 to 5")
            asks += word == "ask"
        elif word == "remove":
            need(len(rest) == 1 and int(rest[0]) in live, "the trip is on the list")
            live.discard(int(rest[0]))
        else:
            need(len(rest) == 2 and int(rest[0]) in live, "the trip is on the list")
            hours(rest[1])
    need(asks >= 1, "at least one ask")
need(total <= 360000, "the sum of d * e is at most 360000")

need(AT == len(DATA), "extra lines at the end")
