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
size = {"new": 1, "open": 0, "close": 0, "load": 3, "coins": 2, "insert": 1, "buy": 1, "cancel": 0, "take": 0, "credit": 0, "cash": 0}
known = set()
asked = 0
letters = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
for _ in range(q):
    parts = line().split(" ")
    need(len(parts) >= 2 and parts[0] in size and len(parts) == size[parts[0]] + 2, "a command and its words")
    name, m, *a = parts
    need(all(p and set(p) <= letters and len(p) <= 20 for p in parts), "a word")
    if name == "new":
        need(a[0] in ("largest", "smallest"), "maker")
        known.add(m)
        continue
    need(m in known, "a machine that was made")
    asked += 1
    numbers = a[1:] if name in ("load", "buy") else a
    need(all(x.isdigit() and 1 <= int(x) <= 100 for x in numbers), "a number out of range")
    need(name not in ("load", "coins") or int(a[-1]) <= 50, "count")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
