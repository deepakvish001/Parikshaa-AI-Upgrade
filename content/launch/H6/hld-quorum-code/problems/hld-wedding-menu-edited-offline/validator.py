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
p = ints(1, 2, 8)[0]
sent = set()
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == 3 and w[0] in ("edit", "send", "get") and w[1].isdigit() and int(w[1]) < p and w[2].isalnum(), "edit, send or get, a phone and a word")
    if w[0] == "send":
        need(w[2] not in sent, "a message's name is used twice")
        sent.add(w[2])
    elif w[0] == "get":
        need(w[2] in sent, "a message nobody sent")

need(AT == len(DATA), "extra lines at the end")
