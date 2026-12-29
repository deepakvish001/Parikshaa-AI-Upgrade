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
desks = ("gate", "web")
plans = ("day", "month", "year")
parts = ("mail", "gift", "card")
num = lambda w, lo, hi: w.isdigit() and lo <= int(w) <= hi
rules = {"gate": 0, "web": 0}
steps = {"gate": 0, "web": 0}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in ("rule", "step", "break", "mend", "join", "retry", "members"), "unknown command")
    if name in ("rule", "step", "join", "retry"):
        need(len(a) > 0 and a[0] in desks, "desk")
    if name == "rule":
        ok = (len(a) == 3 and a[1] == "name" and num(a[2], 1, 12)) or (len(a) == 3 and a[1] == "plan" and a[2] in plans)
        ok = ok or (len(a) == 4 and a[1] == "age" and num(a[2], 1, 120) and num(a[3], int(a[2]), 120))
        rules[a[0]] += 1
        need(ok and rules[a[0]] <= 5, "rule")
    elif name == "step":
        steps[a[0]] += 1
        need(len(a) == 2 and a[1] in parts and steps[a[0]] <= 5, "step")
    elif name in ("break", "mend"):
        need(len(a) == 1 and a[0] in parts + ("audit",), "part")
    elif name == "join":
        need(len(a) == 4 and 1 <= len(a[1]) <= 12 and a[1].isalnum() and a[1] == a[1].lower(), "member name")
        need(num(a[2], 1, 120) and a[3] in plans, "age or plan")
    else:
        need(len(a) == (1 if name == "retry" else 0), "too many words")
    asked += name in ("join", "retry", "members")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
