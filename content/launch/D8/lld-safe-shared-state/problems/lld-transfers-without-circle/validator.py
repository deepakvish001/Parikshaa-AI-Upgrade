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


q = ints(1, 1, 300)[0]
accounts, said = set(), 0
size = {"open": 2, "move": 3, "show": 1, "total": 0, "cross": 4, "ring": 1, "pair": 5, "audit": 3}
for _ in range(q):
    op, *a = line().split(" ")
    need(all(x.isdigit() and str(int(x)) == x for x in a), "plain numbers")
    a = [int(x) for x in a]
    need(all(x <= 1000000 for x in a), "a number out of range")
    said += op != "open"
    if op == "settle":
        need(a and a[0] <= 6 and len(a) == 1 + 3 * a[0], "k moves")
        moves = [a[i:i + 3] for i in range(1, len(a), 3)]
        need(all(m[0] in accounts and m[1] in accounts and m[2] >= 1 for m in moves), "a move")
        continue
    need(op in size and len(a) == size[op], "a command and its numbers")
    if op == "open":
        need(1 <= a[0] <= 99 and a[0] not in accounts and len(accounts) < 8, "a new account")
        accounts.add(a[0])
        continue
    named = {"move": 2, "show": 1, "total": 0, "cross": 2, "ring": 0, "pair": 4, "audit": 2}[op]
    need(all(x in accounts for x in a[:named]), "an open account")
    need(all(x >= 1 for x in a[named:]), "an amount")
    need(op in ("move", "show") or len(accounts) >= 2, "two accounts")
    need(op not in ("cross", "pair", "audit") or len(set(a[:named])) == named, "different accounts")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
