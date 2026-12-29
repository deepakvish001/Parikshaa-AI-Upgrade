import json
import re
from datetime import date


def read_paper(dates, numbers, received):
    def as_date(text, day_first):
        a, b, c = re.split(r"[/.-]", text)
        if len(a) == 4:
            y, m, d = int(a), int(b), int(c)
        else:
            y = int(c) if len(c) == 4 else 2000 + int(c)
            d, m = (int(a), int(b)) if day_first else (int(b), int(a))
        try:
            value = date(y, m, d).isoformat()
        except ValueError:
            return None
        return value if value <= received else None

    def as_number(text, marks):
        point, group = marks
        fit = re.fullmatch(r"(\d+|\d{1,3}(?:%s\d{3})+)(?:%s(\d{1,3}))?" % (re.escape(group), re.escape(point)), text)
        if fit is None:
            return None
        return int(fit[1].replace(group, "")) * 1000 + int((fit[2] or "0").ljust(3, "0"))

    def settle(texts, read, habits):
        if len(texts) > 1:
            return [settle([x], read, habits)[0] for x in texts]
        readings = [[read(x, habit) for x in texts] for habit in habits]
        possible = [r for r in readings if None not in r]
        if not possible:
            return [None] * len(texts)
        return [v[0] if len(set(v)) == 1 else None for v in zip(*possible)]

    return {"dates": settle(dates, as_date, (True, False)), "numbers": settle(numbers, as_number, (".,", ",."))}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_paper(case["dates"], case["numbers"], case["received"]), sort_keys=True))


main()
