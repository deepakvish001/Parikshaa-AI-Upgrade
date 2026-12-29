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


q = ints(1, 1, 2000)[0]
size = {"at": 1, "rates": 3, "hourly": 1, "flat": 1, "level": 3, "close": 1, "open": 1, "park": 3, "leave": 2, "where": 1, "free": 1}
limits = {"rates": (1, 1000), "hourly": (0, 600), "flat": (1, 1000), "level": (0, 50), "close": (1, 50), "open": (1, 50)}
letters = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
now, levels, cur, asked = 0, {}, None, 0
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(w and set(w) <= letters and len(w) <= 20 for w in a), "a word")
    need(i > 0 or name == "at", "the first command is at")
    if name in limits:
        lo, hi = limits[name]
        need(all(w.isdigit() and lo <= int(w) <= hi for w in a), "a number out of range")
    if name == "at":
        cur = a[0]
        levels.setdefault(cur, 0)
    elif name == "level":
        levels[cur] += 1
        need(levels[cur] <= 50, "too many levels")
    elif name in ("park", "leave"):
        need(a[-1].isdigit() and now <= int(a[-1]) <= 100000, "the minutes go down")
        now = int(a[-1])
        need(name == "park" or (a[0].isdigit() and 1 <= int(a[0]) <= 2000), "ticket")
        need(name == "leave" or a[1] in ("bike", "car", "truck"), "size")
    elif name == "free":
        need(a[0] in ("bike", "car", "truck"), "size")
    asked += name not in ("at", "rates", "hourly", "flat")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
