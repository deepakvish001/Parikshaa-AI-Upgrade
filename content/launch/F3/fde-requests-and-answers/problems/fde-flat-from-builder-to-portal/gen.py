import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
GOOD = {
    "prj": lambda: rng.choice(["GRN", "SKY", "ज्योति", "L/K"]),
    "unit_no": lambda: rng.choice(["T%d-" % rng.randint(1, 9), ""]) + str(rng.randint(101, 2904)),
    "config": lambda: rng.choice(["1RK", "1 rk", "2BHK", "3 BHK", "4  bhk", "2 Bhk", "9BHK", "1BHK"]),
    "area": lambda: rng.choice([rng.randint(1, 60), rng.randint(300, 4000), 125, 250, 375]),
    "area_unit": lambda: rng.choice(["SQFT", "SQM"]),
    "price_lakh": lambda: rng.choice([None, str(rng.randint(1, 999)), "%d.%d" % (rng.randint(0, 300), rng.randint(0, 9)), "%d.%02d" % (rng.randint(0, 300), rng.randint(0, 99)), "%d.%02d" % (rng.randint(0, 300), rng.randint(0, 99))]),
    "stat": lambda: rng.choice(["AV", "BK", "SD", "RG"]),
    "possession": lambda: rng.choice(["RTM", "%02d/%d" % (rng.randint(1, 12), rng.randint(2026, 2032))]),
}
BAD = {
    "prj": ["", None], "unit_no": ["", None],
    "config": ["BHK", "0BHK", "2RK", "12BHK", "2.5BHK", "shop", "", None, "2-BHK", "3BHK+S"],
    "area": [0, -5, "1200", "", None], "area_unit": ["SQYD", "sqft", "", None],
    "price_lakh": ["", "call us", "72,5", "72.", ".5", "72.505", "-3", "Rs 72"],
    "stat": ["HD", "av", "", None, "BLK"], "possession": ["13/2027", "00/2027", "3/2027", "2027-03", "03/27", "rtm", "", None, "Mar 2027"],
}
print(t)
for _ in range(t):
    unit = {k: f() for k, f in GOOD.items()}
    wrong = {"good": 0, "money": 0, "bad": rng.randint(1, n)}.get(kind, rng.choice([0, 0, 0, 1, 1, rng.randint(1, n)]))
    if kind == "money":
        unit["price_lakh"] = "%d.%02d" % (rng.randint(0, 300), rng.randint(1, 99))
        unit["area_unit"] = "SQM"
    for k in rng.sample(list(BAD), min(wrong, 8)):
        if rng.random() < 0.25:
            del unit[k]
        else:
            unit[k] = rng.choice(BAD[k])
    if rng.random() < 0.3:
        unit["remarks"] = rng.choice(["", "corner", None])
    print(json.dumps(unit).replace("  ", " \\u0020"))
