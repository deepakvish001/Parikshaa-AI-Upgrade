import json


def quarter_bills(bills):
    totals = {}
    for bill in bills:
        year, month = int(bill["date"][:4]), int(bill["date"][5:7])
        if month < 3:
            year -= 1
        key = (year, (month - 4) % 12 // 3 + 1)
        count, paise = totals.get(key, (0, 0))
        totals[key] = (count + 1, paise + bill["paise"])
    answer = []
    for (year, quarter), (count, paise) in sorted(totals.items()):
        label = "%d-%02d" % (year, (year + 1) % 100)
        answer.append({"year": label, "quarter": "Q%d" % quarter, "bills": count, "paise": paise})
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(quarter_bills(case["bills"]), sort_keys=True))


main()
