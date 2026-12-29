import json


def rules_today(passages, day):
    # TODO: who is in force today, and who is the newest?
    return {"use": [p["id"] for p in passages], "aside": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(rules_today(case["passages"], case["day"]), sort_keys=True))


main()
