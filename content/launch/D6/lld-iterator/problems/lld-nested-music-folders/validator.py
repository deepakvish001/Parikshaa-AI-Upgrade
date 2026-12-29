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
size = {"folder": 2, "song": 2, "remote": 3, "walk": 2, "more": 1, "next": 2, "log": 0}
depth, used, on, asked = {"lib": 1}, {"lib"}, set(), 0
def number(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in x) for x in a), "a name")
    if name in ("folder", "song", "remote"):
        on.clear()
        need(a[0] in depth, "no such folder")
        if name == "song":
            need(a[1] != "none", "a song called none")
            continue
        need(a[1] not in used, "a name used twice")
        used.add(a[1])
        if name == "folder":
            depth[a[1]] = depth[a[0]] + 1
            need(depth[a[1]] <= 20, "too deep")
        else:
            number(a[2], 0, 1000)
        continue
    if name == "walk":
        need(a[1] in depth, "no such folder")
        on.add(a[0])
        continue
    asked += 1
    if name != "log":
        need(a[0] in on, "no such walk")
    if name == "next":
        number(a[1], 1, 20)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
