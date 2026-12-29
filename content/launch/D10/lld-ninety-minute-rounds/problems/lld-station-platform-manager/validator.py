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
shape = {"station": "n", "platform": "wn", "speaker": "w", "screen": "w", "plan": "wnnn", "delay": "wn",
         "cancel": "w", "where": "w", "board": "w", "conflicts": "wnn"}
asked = 0
for i in range(q):
    name, *a = line().split(" ")
    need(name in shape and len(a) == len(shape[name]), "a command and its words")
    need(name == "station" or i > 0, "station comes first")
    for kind, x in zip(shape[name], a):
        need(x.isdigit() if kind == "n" else x.isalnum() and x == x.lower() and len(x) <= 10, "a word or a number")
    n = [int(x) for kind, x in zip(shape[name], a) if kind == "n"]
    if name == "station":
        need(n[0] <= 60, "gap")
    elif name in ("platform", "plan"):
        need(1 <= n[0] <= 30, "coaches")
    elif name == "delay":
        need(1 <= n[0] <= 500, "minutes")
    if name in ("plan", "conflicts"):
        need(n[-2] < n[-1] <= 5000, "arrival before departure")
    asked += name not in ("station", "speaker", "screen")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
