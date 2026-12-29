import json


def settle(q, after, allowed):
    end = q["deadline"]
    (one, good1), (two, good2) = q["copies"]
    begin = None
    if not good1 and one <= after:
        begin = one
    elif one > after:
        begin = after
    if not allowed or begin is None or begin >= end:
        begin = None
    starts = [0] if begin is None else [0, begin]
    over = [(one, 1, good1)]
    if begin is not None:
        over.append((begin + two, 2, good2))
    wins = sorted((at, n) for at, n, good in over if good and at <= end)
    if wins:
        at, n = wins[0]
        rest = [m for t, m, _ in over if m != n and (t, m) > (at, n)]
        # copy 2 is only there if it had started before the winner came
        rest = [m for m in rest if m == 1 or begin <= at]
        return "from copy %d" % n, at, starts, rest
    late = [n for at, n, _ in over if at > end]
    return None, end if late else max(at for at, _, _ in over), starts, late


for _ in range(int(input())):
    case = json.loads(input())
    second, out = 0, []
    for i, q in enumerate(case["questions"], 1):
        allowed = not q["writes"] and 100 * (second + 1) <= case["share"] * i
        text, at, starts, gone = settle(q, case["after"], allowed)
        second += len(starts) - 1
        out.append({"text": text, "at": at, "starts": starts, "cancelled": gone})
    print(json.dumps(out, sort_keys=True))
