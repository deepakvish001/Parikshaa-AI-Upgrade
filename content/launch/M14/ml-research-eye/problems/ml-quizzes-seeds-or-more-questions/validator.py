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


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    D, S, I = ints(3, 2, 200)
    need(D <= 12 and S <= 12, "D and S at most 12")
    quiz, seed, question, answer, budget = ints(5, 1, 100000000)
    need(max(quiz, seed, question, answer) <= 100000, "a price is at most 100000")
    need(quiz + seed + question + answer <= budget, "one of each must fit the budget")
    need(budget <= 5000 * min(quiz, seed), "budget / quiz and budget / seed at most 5000")
    total += (budget // quiz) * (budget // seed)
    for _ in range(D * S):
        row = line().split()
        need(len(row) == I and all(0 <= float(x) <= 100 for x in row), "I scores from 0 to 100")
need(total <= 40000000, "the budgets allow too many splits")

need(AT == len(DATA), "extra lines at the end")
