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


n, q = ints(2, 0)
need(1 <= n <= 1000 and q <= 2000, "n or q out of range")
team = {}
for _ in range(n):
    p = line().split()
    need(len(p) == 3 and 1 <= len(p[0]) <= 8 and p[0].isalnum() and p[0] == p[0].lower() and p[0] not in team, "bad team")
    team[p[0]] = [int(p[1]), int(p[2])]
    need(0 <= team[p[0]][0] <= 1000000 and 0 <= team[p[0]][1] <= 1000000, "bad score")
for _ in range(q):
    p = line().split()
    need(len(p) == 3 and p[0] in team, "bad change")
    need(-1000 <= int(p[1]) <= 1000 and 0 <= int(p[2]) <= 1000, "bad delta")
    team[p[0]][0] += int(p[1])
    team[p[0]][1] += int(p[2])
    need(0 <= team[p[0]][0] <= 1000000 and team[p[0]][1] <= 1000000, "score out of range")

need(AT == len(DATA), "extra lines at the end")
