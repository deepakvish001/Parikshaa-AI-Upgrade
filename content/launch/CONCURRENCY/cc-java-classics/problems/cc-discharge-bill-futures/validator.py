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


p, e = ints(2, 1)
need(p <= 6 and 2 * p <= e <= 3 * p, "p or e is out of range")
rec, ins, bill = {}, set(), set()
for _ in range(e):
    w = line().split()
    need(len(w) == 4 and w[0] in ("record", "bill", "ins") and w[2] in ("ok", "fail"), "bad answer")
    i = int(w[1])
    need(1 <= i <= p, "no such patient")
    if w[2] == "ok":
        need(w[3].isdigit() and int(w[3]) <= 100000, "bad value")
    else:
        need(w[3].isalpha() and w[3].islower(), "bad reason")
    if w[0] == "record":
        need(i not in rec, "two records")
        rec[i] = w[2]
    elif w[0] == "ins":
        need(i not in ins, "two insurance answers")
        ins.add(i)
    else:
        need(rec.get(i) == "ok" and i not in bill, "a bill without a record, or two bills")
        bill.add(i)
need(len(rec) == p and len(ins) == p and len(bill) == sum(1 for v in rec.values() if v == "ok"), "an answer is missing")

need(AT == len(DATA), "extra lines at the end")
