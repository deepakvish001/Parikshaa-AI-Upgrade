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


q = ints(1, 3, 2001)[0]
s = ints(3, 0, 1000)
need(1 <= s[0] <= 100 and s[1] <= 20 and s[2] >= 1, "gap, deep or limit out of range")
home, last, begun = {}, 0, False
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "host":
        need(len(w) == 3 and not begun and w[1] not in home and "/" not in w[1] and w[2].isalnum(), "a site is named once, before all else")
        home[w[1]] = w[2]
        continue
    begun = begun or w[0] in ("add", "take")
    if w[0] == "add":
        need(len(w) == 4 and w[2].isdigit() and w[3].isdigit(), "add, a url, a priority and a depth")
        need("/" in w[1] and w[1].split("/")[0] in home, "a url of an unknown site")
        need(int(w[2]) <= 9 and int(w[3]) <= 30, "priority or depth out of range")
    else:
        need(len(w) == 2 and w[0] in ("take", "ok", "busy") and w[1].isdigit(), "take, ok or busy, and a time")
        need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
        last = int(w[1])
need(begun and 1 <= len(home) <= 60, "no add and no take, or a wrong number of sites")

need(AT == len(DATA), "extra lines at the end")
