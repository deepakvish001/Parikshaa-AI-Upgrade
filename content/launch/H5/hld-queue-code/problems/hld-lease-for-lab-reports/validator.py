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
ints(1, 1, 1000)
names, takes, dead, last = set(), set(), set(), 0
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 3 and w[0] in ("add", "take", "ack", "extend", "crash") and w[1].isdigit() and w[2].isalnum(), "a command, a time and a name")
    need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "add":
        need(w[2] not in names, "a report's name is used twice")
        names.add(w[2])
    elif w[0] == "take":
        need(w[2] not in takes, "a take's name is used twice")
        takes.add(w[2])
    else:
        need(w[2] in takes and w[2] not in dead, "no such take, or its worker is dead")
        if w[0] == "crash":
            dead.add(w[2])

need(AT == len(DATA), "extra lines at the end")
