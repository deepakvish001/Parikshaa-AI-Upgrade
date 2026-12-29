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
size = {"file": 2, "add": 1, "plain": 1, "name": 1, "show": 1, "ready": 1, "log": 0}
asked = n = 0
for _ in range(q):
    cmd, *a = line().split(" ")
    need(cmd in size and len(a) == size[cmd], "a command and its words")
    if cmd in ("file", "add", "plain"):
        need(a[0] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
        need(cmd != "file" or (a[1].isdigit() and int(a[1]) <= 9999), "size")
        n += cmd != "file"
    else:
        asked += 1
        need(cmd == "log" or (a[0].isdigit() and 1 <= int(a[0]) <= n), "no such picture")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
