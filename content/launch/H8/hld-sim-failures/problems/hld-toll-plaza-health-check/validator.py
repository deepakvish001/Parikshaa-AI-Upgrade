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
t = ints(1, 1, 40)[0]
names = {"rate": (1, 50000), "server_rps": (100, 5000), "lanes": (1, 200), "lost_limit": (1, 10**6), "alarms_a_day": (1, 100), "server_price": (1, 1000), "check_price": (1, 100), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"misses"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    m = c["misses"]
    need(1 <= len(m) <= 6 and m[0][0] == 1 and all(a[0] < b[0] and a[1] > b[1] for a, b in zip(m, m[1:])), "misses starts at 1 second; seconds rise, misses fall")
    need(all(type(s) is int and type(b) is int and s <= 10 and 1 <= b <= 999 for s, b in m), "at most 10 seconds, 1 to 999 misses")

need(AT == len(DATA), "extra lines at the end")
