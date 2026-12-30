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


q = ints(1, 2, 1001)[0]
names = line().split(" ")
need(1 <= len(names) <= 9 and len(set(names)) == len(names), "1 to 9 different names")
need(all(x.isalnum() and x != "none" for x in names), "a server's name")
up, items = set(names), set()
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in ("write", "copy", "crash", "back", "log"), "no such command")
    need(len(w) == {"copy": 3, "log": 1}.get(w[0], 2), "wrong number of words")
    if w[0] == "write":
        need(w[1].isalnum() and w[1] not in items, "an item is written twice")
        items.add(w[1])
    elif w[0] == "copy":
        need(w[1] in names and w[2].isdigit() and 1 <= int(w[2]) <= 1000, "a server and n")
    elif w[0] == "crash":
        need(w[1] in up, "only a server that is up can crash")
        up.remove(w[1])
    elif w[0] == "back":
        need(w[1] in names and w[1] not in up, "only a server that is down can come back")
        up.add(w[1])

need(AT == len(DATA), "extra lines at the end")
