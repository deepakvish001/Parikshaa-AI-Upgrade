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


q = ints(1, 1, 400)[0]
def good(name):
    return 0 < len(name) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name)
def number(text, lo, hi):
    need(text.isdigit() and text == str(int(text)) and lo <= int(text) <= hi, "a number out of range")
    return int(text)
boxes = {"main": []}
at = "main"
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name in ("count", "export", "people"):
        need(not a, "no words after this question")
        asked += 1
    elif name in ("search", "searchall"):
        need(len(a) == 1 and good(a[0]), "one word to search")
        asked += 1
    elif name == "inbox":
        need(len(a) == 1 and good(a[0]), "a name")
        at = a[0]
        boxes.setdefault(at, [])
    elif name == "text":
        need(len(a) >= 3 and good(a[0]), "a sender, k and the words")
        k = number(a[1], 1, 5)
        need(len(a) == k + 2 and all(good(w) for w in a[2:]), "k words")
        boxes[at].append(0)
    else:
        need(name in ("voice", "forward") and len(a) == 2 and good(a[0]), "a known command")
        if name == "voice":
            number(a[1], 1, 600)
            boxes[at].append(0)
        else:
            depth = boxes[at][number(a[1], 1, len(boxes[at])) - 1] + 1
            need(depth <= 8, "too many forwards around one message")
            boxes[at].append(depth)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
