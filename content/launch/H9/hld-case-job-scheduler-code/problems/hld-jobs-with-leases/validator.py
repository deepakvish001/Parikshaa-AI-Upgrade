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


q = ints(1, 3, 2001)[0]
s = ints(3, 0, 1000)
need(s[0] >= 1 and 1 <= s[2] <= 5, "lease or tries out of range")
every, last, claims = {}, 0, 0
for _ in range(q - 1):
    w = line().split(" ")
    if w[0] == "job":
        need(len(w) == 5 and not claims and w[1].isalnum() and w[1] not in every, "a job is named once, before all else")
        need(w[2].isdigit() and w[3].isdigit() and int(w[2]) <= 10**6 and int(w[3]) <= 10**6, "a time out of range")
        every[w[1]] = int(w[3])
        if w[4] != "-":
            names = w[4].split(",")
            need(len(set(names)) == len(names) and w[1] not in names, "a name twice in after")
            for name in names:
                need(every.get(name) == int(w[3]), "after names a later job or one with another every")
    else:
        need(len(w) == 3 and w[0] in ("claim", "ok", "bad") and w[1].isdigit() and w[2].isalnum(), "claim, ok or bad, a time and a worker")
        need(claims or w[0] == "claim", "the first line after the jobs is a claim")
        need(last <= int(w[1]) <= 10**6, "the time goes back or is too large")
        last, claims = int(w[1]), claims + 1
need(claims and 1 <= len(every) <= 60, "no claim, or a wrong number of jobs")

need(AT == len(DATA), "extra lines at the end")
