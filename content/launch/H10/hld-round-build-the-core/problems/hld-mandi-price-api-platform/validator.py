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


import json
q = ints(1, 2, 4000)[0]
s = json.loads(line())
need(all(p.isalnum() and p[0].isalpha() for p in s["plans"]), "a plan's name")
need(set(s) == {"grace", "plans"} and type(s["grace"]) is int and 0 <= s["grace"] <= 10**7 and s["plans"], "grace and plans")
for p in s["plans"].values():
    need(set(p) == {"fee", "free", "price", "rate"} and all(type(x) is int and 0 <= x <= 10**9 for x in p.values()) and 1 <= p["rate"] <= 1000, "a plan")
size = {"open": 3, "change": 4, "make_key": 3, "replace": 3, "call": 5, "bill": 3}
accounts, last = set(), 0
for _ in range(q - 1):
    w = line().split(" ")
    need(len(w) == size.get(w[0], 0), "one call with its words")
    if w[0] == "open":
        need(w[1].isalnum() and w[1][0].isalpha() and w[1] not in accounts and w[2] in s["plans"], "an account opened once, with a plan")
        accounts.add(w[1])
    elif w[0] == "bill":
        need(w[1] in accounts and w[2].isdigit() and int(w[2]) <= 38, "a bill")
    else:
        need(w[1].isdigit() and last <= int(w[1]) <= 10**8, "the time goes back or is too large")
        last = int(w[1])
        if w[0] in ("change", "make_key"):
            need(w[2] in accounts, "an account that is not open")
        if w[0] == "change":
            need(w[3] in s["plans"], "a plan")
        if w[0] in ("replace", "call"):
            need(w[2][0] == "k" and w[2][1:].isdigit() and w[2][1:] == str(int(w[2][1:])), "a key")
        if w[0] == "call":
            need(w[3].isalnum() and w[3][0].isalpha() and w[4].isdigit() and 1 <= int(w[4]) <= 10**9, "a call")

need(AT == len(DATA), "extra lines at the end")
