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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"size", "queue", "bad", "busy"} and c["size"] in (2, 4, 8, 16, 32, 64), "size, queue, bad and busy")
    need(len(c["queue"]) <= 1000 and all(len(r) == 2 and r[1] != "" for r in c["queue"]), "at most 1000 records of number and order")
    nos = [r[0] for r in c["queue"]]
    need(nos == sorted(set(nos)), "the numbers do not grow")
    need(set(c["bad"]) <= set(nos) and len(set(c["bad"])) == len(c["bad"]), "a bad record that is not in the queue, or twice")
    b = c["busy"]
    need(b == sorted(set(b)) and all(x >= 1 for x in b) and all(y - x > 3 for x, y in zip(b, b[3:])), "more than 3 busy calls in a row")

need(AT == len(DATA), "extra lines at the end")
