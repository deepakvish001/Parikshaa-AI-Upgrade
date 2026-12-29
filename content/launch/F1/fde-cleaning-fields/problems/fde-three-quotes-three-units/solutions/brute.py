import json
import math
import re
from fractions import Fraction


def cost(q):
    amount, unit = re.fullmatch(r"\s*([0-9.]+)\s*([a-z]+)\s*", q["pack"].lower()).groups()
    kilos = Fraction(amount) if unit[0] == "k" else Fraction(amount) / 1000
    price = q["price"].lower()
    number = Fraction(re.search(r"[0-9]+(\.[0-9]+)?", price).group())
    paise = number if price.strip().endswith("paise") else number * 100
    return paise / kilos


for _ in range(int(input())):
    quotes = json.loads(input())["quotes"]
    order = sorted((cost(q), i) for i, q in enumerate(quotes))
    best, i = order[0]
    print(json.dumps({"supplier": quotes[i]["supplier"], "paise_per_kg": math.floor(best + Fraction(1, 2))}, sort_keys=True, ensure_ascii=False))
