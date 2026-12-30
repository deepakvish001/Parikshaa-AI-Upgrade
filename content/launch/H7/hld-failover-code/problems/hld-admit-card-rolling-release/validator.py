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
q = ints(1, 1, 200)[0]
whole = lambda x, lo, hi: type(x) is int and lo <= x <= hi
for _ in range(q):
    c = json.loads(line())
    need(set(c) == {"servers", "size", "extra", "least", "fails", "runs"}, "the six keys")
    n = c["servers"]
    need(whole(n, 1, 30) and whole(c["size"], 1, n), "servers or size out of range")
    need(whole(c["extra"], 0, 100) and whole(c["least"], 1, 10**6), "extra or least out of range")
    need(all(whole(x, 1, n) for x in c["fails"]) and c["fails"] == sorted(set(c["fails"])), "fails are server numbers in order")
    need(len(c["runs"]) == 1 + (n + c["size"] - 1) // c["size"], "one run before and one for each batch")
    for run in c["runs"]:
        need(len(run) == n, "one row for each server")
        for row in run:
            need(len(row) == 3 and row[0] in (0, 1) and whole(row[1], 0, 10**6) and whole(row[2], 0, row[1]), "up, requests, errors")
    need(sum(row[1] for row in c["runs"][0]) >= 1, "no request before the release")

need(AT == len(DATA), "extra lines at the end")
