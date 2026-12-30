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


q = ints(1, 2, 3001)[0]
parts = ints(1, 1, 20)[0]
groups = set()
sizes = {"add": 3, "join": 3, "read": 4, "commit": 2, "restart": 2, "lag": 2}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in sizes and len(w) == sizes[w[0]], "an unknown call or a wrong number of words")
    names = w[1:3] if w[0] == "add" else w[1:2]
    need(all(1 <= len(x) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in x) for x in names), "a bad word")
    if w[0] == "join":
        need(w[1] not in groups and w[2] in ("old", "new"), "a group joins twice, or neither old nor new")
        groups.add(w[1])
    elif w[0] != "add":
        need(w[1] in groups, "a group that has not joined")
    if w[0] == "read":
        need(w[2].isdigit() and int(w[2]) < parts and w[3].isdigit() and 1 <= int(w[3]) <= 1000, "a bad partition or limit")

need(AT == len(DATA), "extra lines at the end")
