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
s = ints(5, 1, 1000)
need(s[1] <= 100 and s[2] <= s[3] <= 50, "per, low or high out of range")
names, last = set(), 0
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("add", "tick", "done", "crash"), "an unknown command")
    need(len(w) == {"add": 4, "tick": 2, "done": 3, "crash": 3}[w[0]], "a wrong number of words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "add":
        need(w[2].isalnum() and w[2] not in names, "a photo's name is used twice")
        names.add(w[2])
        need(w[3].isdigit() and int(w[3]) <= 9, "an urgency out of range")
    elif w[0] != "tick":
        need(w[2].isdigit() and 1 <= int(w[2]) <= 100, "a place out of range")

need(AT == len(DATA), "extra lines at the end")
