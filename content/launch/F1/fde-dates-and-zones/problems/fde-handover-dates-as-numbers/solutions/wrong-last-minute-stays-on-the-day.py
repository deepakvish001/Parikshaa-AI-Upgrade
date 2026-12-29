import json
from datetime import date, timedelta

KNOWN_NUMBER, KNOWN_DATE = 45292, date(2024, 1, 1)


def read_handovers(cells):
    answer = []
    for cell in cells:
        if cell is None or str(cell).strip() == "":
            answer.append(None)
            continue
        try:
            number = float(cell)
        except ValueError:
            answer.append(cell)
            continue
        minutes = int(number * 1440 + 0.5)
        days, minute = int(number), minutes % 1440
        text = (KNOWN_DATE + timedelta(days=days - KNOWN_NUMBER)).isoformat()
        if minute:
            text += " %02d:%02d" % divmod(minute, 60)
        answer.append(text)
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_handovers(case["cells"]), sort_keys=True))


main()
