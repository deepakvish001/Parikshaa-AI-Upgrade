import json


def minutes(text):
    return int(text[:2]) * 60 + int(text[3:])


def clock(n):
    return f"{n // 60:02d}:{n % 60:02d}"


def plan_day(calls, mechanics, travel):
    # TODO: sort the calls, look at every gap, keep what is left
    return {"days": {m["name"]: [] for m in mechanics}, "left": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_day(case["calls"], case["mechanics"], case["travel"]), sort_keys=True))


main()
