import json
from email.utils import parsedate_to_datetime


def signing_time(now, replies):
    usable = []
    for r in replies:
        if "Age" in r["headers"] or r["back"] < r["sent"]:
            continue
        try:
            date = int(parsedate_to_datetime(r["headers"].get("Date", "")).timestamp())
        except ValueError:
            continue
        usable.append((r["back"] - r["sent"], date * 1000 - (r["sent"] + r["back"]) // 2))
    if not usable:
        return now // 1000
    _, ahead = min(reversed(usable[-5:]), key=lambda pair: pair[0])
    return (now + ahead) // 1000


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(signing_time(case["now"], case["replies"]))


main()
