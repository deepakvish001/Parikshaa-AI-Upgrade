import json
from datetime import date, timedelta


def forecast(start, spent, holidays, month, budget):
    # TODO: your code here
    return {"bill": 0, "over_on": None}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(forecast(c["start"], c["spent"], c["holidays"], c["month"], c["budget"]), sort_keys=True))


main()
