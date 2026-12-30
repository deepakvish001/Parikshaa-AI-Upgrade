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


q = ints(1, 4, 3003)[0]
ints(1, 1, 50)
owner, names = {}, []
for _ in range(2):
    w = line().split(" ")
    need(2 <= len(w) <= 6 and all(x.isalnum() for x in w), "a name and 1 to 5 devices")
    need(w[0] not in names, "the same name twice")
    names.append(w[0])
    for d in w[1:]:
        need(d not in owner, "a device twice")
        owner[d] = w[0]
top, keys = 0, {}
for _ in range(q - 3):
    w = line().split(" ")
    if w[0] == "send":
        need(len(w) == 4 and w[1] in owner and w[2].isalnum() and w[3].isalnum(), "a send")
        if (w[1], w[2]) in keys:
            need(keys[w[1], w[2]] == w[3], "a repeat with another text")
        else:
            keys[w[1], w[2]] = w[3]
            top += 1
    elif w[0] in ("sync", "read"):
        need(len(w) == 3 and w[1] in owner and w[2].isdigit() and int(w[2]) <= top, "a device and a number given out")
    elif w[0] == "mark":
        need(len(w) == 2 and w[1].isdigit() and 1 <= int(w[1]) <= top, "a message that exists")
    else:
        need(w[0] == "unread" and len(w) == 2 and w[1] in names, "unread and a name")

need(AT == len(DATA), "extra lines at the end")
