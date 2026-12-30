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


q = ints(1, 5, 1601)[0]
n, most = ints(2, 1, 7)
need(3 <= n and most <= 5, "n or most out of range")
logs, terms = [], []
for _ in range(n):
    w = line().split(" ")
    need(w[0].isdigit() and 1 <= int(w[0]) <= 100 and len(w) <= 61, "a term and at most 60 entries")
    log = []
    for e in w[1:]:
        t, _, ball = e.partition(":")
        need(t.isdigit() and int(t) >= 1 and ball.isalnum(), "an entry is term:ball")
        log.append((int(t), ball))
    need(all(a[0] <= b[0] for a, b in zip(log, log[1:])), "terms go down in a log")
    need(not log or log[-1][0] <= int(w[0]), "an entry of a term the server has not seen")
    terms.append(int(w[0]))
    logs.append(log)
need(terms[0] not in terms[1:], "a follower has the leader's term")
for a in logs:
    need(all(t != terms[0] for t, _ in a), "an entry of the leader's term")
    for b in logs:
        same = [i for i in range(min(len(a), len(b))) if a[i][0] == b[i][0]]
        need(not same or a[: same[-1] + 1] == b[: same[-1] + 1], "equal terms after different beginnings")
for _ in range(q - 1 - n):
    w = line().split(" ")
    need(len(w) == 2, "a command and a word")
    if w[0] == "ball":
        need(w[1].isalnum(), "a ball")
    else:
        need(w[0] in ("send", "give", "copy", "lose") and w[1].isdigit(), "a command and a number")
        need(1 <= int(w[1]) < n if w[0] == "send" else int(w[1]) <= 10**6, "the number is out of range")

need(AT == len(DATA), "extra lines at the end")
