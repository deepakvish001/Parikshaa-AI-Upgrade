import json


def night_report(read, answers):
    # TODO: every lot of read stands in exactly one count
    return {"read": len(read)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(night_report(case["read"], case["answers"]), sort_keys=True))


main()
