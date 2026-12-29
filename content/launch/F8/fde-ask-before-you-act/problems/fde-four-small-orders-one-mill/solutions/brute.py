import json
from fractions import Fraction


def cost(o):
    plain = Fraction(o.get("freight", 0))
    for row in o["lines"]:
        plain += row["bags"] * row["rate"]
    tax = plain * o["gst"] / 100
    whole = tax.numerator // tax.denominator
    if tax - whole >= Fraction(1, 2):
        whole += 1
    return int(plain) + whole


for _ in range(int(input())):
    case = json.loads(input())
    said = []
    for i, o in enumerate(case["orders"]):
        money = cost(o)
        for j in range(i):
            p = case["orders"][j]
            if said[j] == "agent" and p["mill"] == o["mill"] and p["day"] == o["day"]:
                money += cost(p)
        limit = case["limits"][o["mill"]] if o["mill"] in case["limits"] else case["usual"]
        said.append("owner" if money > limit else "agent")
    print(json.dumps(said))
