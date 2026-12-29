import json
from datetime import datetime, timedelta
from fractions import Fraction


def read(cell):
    text = "" if cell is None else str(cell)
    if not text.strip():
        return None
    try:
        days = Fraction(text) - 45292
    except ValueError:
        return text
    micro = days * 86400 * 10**6
    when = datetime(2024, 1, 1) + timedelta(microseconds=micro.numerator // micro.denominator, seconds=30)
    return when.strftime("%Y-%m-%d" if (when.hour, when.minute) == (0, 0) else "%Y-%m-%d %H:%M")


for _ in range(int(input())):
    print(json.dumps([read(c) for c in json.loads(input())["cells"]], sort_keys=True))
