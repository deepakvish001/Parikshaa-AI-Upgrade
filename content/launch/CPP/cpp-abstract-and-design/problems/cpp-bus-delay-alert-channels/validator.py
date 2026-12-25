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


q = ints(1, 1, 300)[0]
subs = sends = 0
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("add", "send"), "bad operation")
    if w[0] == "add":
        need(len(w) == 3 and w[1] in ("sms", "app", "speaker"), "bad add")
        need(1 <= len(w[2]) <= 8 and all("a" <= c <= "z" for c in w[2]), "bad name")
        subs += 1
    else:
        need(len(w) == 2 and 1 <= len(w[1]) <= 30, "bad send")
        need(all(c in "abcdefghijklmnopqrstuvwxyz0123456789-!" for c in w[1]), "bad message")
        sends += 1
need(subs <= 100 and sends <= 200, "too many")

need(AT == len(DATA), "extra lines at the end")
