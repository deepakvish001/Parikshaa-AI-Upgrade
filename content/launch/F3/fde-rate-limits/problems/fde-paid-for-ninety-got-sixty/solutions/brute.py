import json
from fractions import Fraction

for _ in range(int(input())):
    case = json.loads(input())
    drop = Fraction(case["per_minute"], 60)
    level, second = Fraction(case["size"]), 0
    answers, sent = [], 0
    for now, n in case["asks"]:
        while second < now:
            second += 1
            level = min(Fraction(case["size"]), level + drop)
        ok = level >= n
        if ok:
            level -= n
            sent += n
        answers.append(ok)
    print(json.dumps({"answers": answers, "sent": sent}, sort_keys=True))
