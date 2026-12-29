import json
from fractions import Fraction


def closed(run, n, base, case):
    rows = run[:n]
    asked = sum(row[1] for row in rows)
    if min(row[0] for row in rows) == 0 or asked < case["least"]:
        return True
    return Fraction(sum(row[2] for row in rows), asked) - base > Fraction(case["extra"], 100)


for _ in range(int(input())):
    case = json.loads(input())
    n, size, runs = case["servers"], case["size"], case["runs"]
    base = Fraction(sum(row[2] for row in runs[0]), sum(row[1] for row in runs[0]))
    ends = [min(n, k) for k in range(size, n + size, size)]
    wrong_gate = next((b for b, end in enumerate(ends) if closed(runs[b + 1], end, base, case)), len(ends))
    wrong_install = (min(case["fails"]) - 1) // size if case["fails"] else len(ends)
    if wrong_install <= wrong_gate and wrong_install < len(ends):
        last, gates, end = min(case["fails"]), wrong_install, "rolled back"
    elif wrong_gate < len(ends):
        last, gates, end = ends[wrong_gate], wrong_gate + 1, "rolled back"
    else:
        last, gates, end = n, len(ends), "released"
    log = [f"?{n}"]
    for k in range(1, last + 1):
        log.append(("!" if k in case["fails"] else "+") + f"s{k}")
        if k in ends and ends.index(k) < gates:
            log.append(f"?{k}")
    if end == "rolled back":
        log += [f"-s{k}" for k in range(last, 0, -1)]
    print(*log, "=", end)
