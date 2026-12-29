import json
from fractions import Fraction


def rupees(x):
    return int((x + Fraction(1, 2)) // 1)


for _ in range(int(input())):
    w = json.loads(input())
    minute = Fraction(w["rate"], 60 * 100)
    at_night = minute * (1 + Fraction(w["extra"], 100))
    earned = Fraction(0)
    for s in w["shifts"]:
        earned += (s["minutes"] - s["night"]) * minute
        earned += s["night"] * at_night
    pay, fund = rupees(earned), rupees(earned * w["fund"] / 100)
    print(json.dumps({"pay": pay, "fund": fund, "advance": w["advance"], "in_hand": pay - fund - w["advance"]}, sort_keys=True))
