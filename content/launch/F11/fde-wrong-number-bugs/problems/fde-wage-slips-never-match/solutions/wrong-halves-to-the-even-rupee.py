import json

# 60 minutes, 100 percent, 100 paise: so many units make one rupee.
UNITS = 60 * 100 * 100


def half_up(x, d):
    """x / d as the nearest whole number; a half goes up. This helper is right."""
    return (2 * x + d) // (2 * d)


def month_slip(worker):
    parts = 0
    for shift in worker["shifts"]:
        parts += shift["minutes"] * 100 + shift["night"] * worker["extra"]
    earned = parts * worker["rate"]
    pay = round(earned / UNITS)
    fund = round(earned * worker["fund"] / (UNITS * 100))
    return {
        "pay": pay,
        "fund": fund,
        "advance": worker["advance"],
        "in_hand": pay - fund - worker["advance"],
    }


def main():
    for _ in range(int(input())):
        print(json.dumps(month_slip(json.loads(input())), sort_keys=True))


main()
