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


q = ints(1, 2, 2001)[0]
ints(1, 1, 1000)
last, callers = 0, set()
sizes = {"ask": 4, "answer": 4, "fail": 3, "booked": 3}
for _ in range(q - 1):
    w = line().split(" ")
    need(w[0] in sizes and len(w) == sizes[w[0]], "ask, answer, fail or booked with its words")
    need(w[1].isdigit() and last <= int(w[1]) <= 10**6, "the time goes back or is too large")
    last = int(w[1])
    if w[0] == "ask":
        need(w[2].isalnum() and w[2] not in callers and w[3].isalnum(), "a caller asks once, and names are letters and digits")
        callers.add(w[2])
    elif w[0] == "booked":
        need(w[2].isalnum(), "a day is letters and digits")
    else:
        need(w[2].isdigit() and 1 <= int(w[2]) <= 2000, "a load is 1 to 2000")
        need(w[0] == "fail" or (w[3].isdigit() and int(w[3]) <= 5000), "slots are 0 to 5000")

need(AT == len(DATA), "extra lines at the end")
