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
t = ints(1, 1, 50)[0]
names = {"renewals": (1, 200), "wait_s": (1, 120), "office_rps": (1, 2000), "worker_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"answers", "success"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(list(c["answers"]) == ["calm", "slow"] and list(c["success"]) == ["calm", "slow"], "the calm and the slow hour")
    for h in ("calm", "slow"):
        rows, goal = c["answers"][h], c["success"][h]
        need(type(goal) is int and 1 <= goal <= 99, "success from 1 to 99")
        need(1 <= len(rows) <= 6 and all(a[0] < b[0] for a, b in zip(rows, rows[1:])), "one to six rows, seconds rising")
        need(all(type(s) is int and type(p) is int and 1 <= s <= 60 and 1 <= p <= 100 for s, p in rows) and sum(p for _, p in rows) <= 100, "seconds 1 to 60, percents at most 100 in all")

need(AT == len(DATA), "extra lines at the end")
