import json


def last_call(plan):
    calls = (plan["voters"] + plan["per_call"] - 1) // plan["per_call"]
    first = max(plan["start"], plan["opens"])
    left, day = calls, 1
    while True:
        minutes = max(0, plan["closes"] - first)
        room = min(plan["per_day"], (plan["closes"] - plan["opens"]) * plan["per_minute"])
        if left <= room:
            break
        left -= room
        day += 1
        first = plan["opens"]
    minute = first + (left - 1) // plan["per_minute"]
    return {"calls": calls, "day": day, "clock": f"{minute // 60:02d}:{minute % 60:02d}"}


def main():
    for _ in range(int(input())):
        print(json.dumps(last_call(json.loads(input())), sort_keys=True))


main()
