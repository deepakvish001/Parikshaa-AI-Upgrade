import json
from datetime import date


def read_column(sent_on, cells):
    def read(day_first):
        dates = []
        for cell in cells:
            if cell is None:
                dates.append(None)
                continue
            a, b, year = [int(p) for p in cell.split("/")]
            try:
                text = (date(year, b, a) if day_first else date(year, a, b)).isoformat()
            except ValueError:
                return None
            if text > sent_on:
                return None
            dates.append(text)
        return dates

    everything = cells
    cells = everything[:5]
    can = [order for order in (True, False) if read(order) is not None]
    cells = everything
    by_day = read(True) if True in can else None
    by_month = read(False) if False in can else None
    if len(can) == 2 and (by_day is None) != (by_month is None):
        return {"order": "ask the yard", "dates": []}
    if by_day is None and by_month is None:
        return {"order": "broken", "dates": []}
    if by_month is None:
        return {"order": "day first", "dates": by_day}
    if by_day is None:
        return {"order": "month first", "dates": by_month}
    if by_day == by_month:
        return {"order": "same", "dates": by_day}
    return {"order": "ask the yard", "dates": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_column(case["sent_on"], case["cells"]), sort_keys=True))


main()
