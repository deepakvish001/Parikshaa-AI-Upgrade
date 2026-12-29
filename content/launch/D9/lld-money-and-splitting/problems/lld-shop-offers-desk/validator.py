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


q = ints(1, 1, 1000)[0]
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
word = lambda w: 1 <= len(w) <= 12 and set(w) <= ok
form = {"basket": "w", "put": "wmc", "take": "wc", "free": "wwwtt", "percent": "wwwc", "pair": "wwwwm", "big": "wwmm", "end": "w", "bill": ""}
most = {"m": 100000, "c": 100, "t": 10}
running = set()
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in form and len(a) == len(form[name]), "a command and its words")
    for x, f in zip(a, form[name]):
        need(word(x) if f == "w" else x.isdigit() and 1 <= int(x) <= most[f], "a word or a number out of range")
    if name in ("free", "percent", "pair", "big"):
        need(a[1] not in running, "the name of a running offer")
        running.add(a[1])
    if name == "pair":
        need(a[2] != a[3], "a pair of one item")
    if name == "end":
        running.discard(a[0])
    asked += name in ("take", "end", "bill")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
