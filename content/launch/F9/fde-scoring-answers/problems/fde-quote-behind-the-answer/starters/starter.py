import json


def check_quotes(pages, questions):
    # TODO: find where every quote stands, then give the verdict
    return {"verdicts": {}, "answers_right": 0, "can_be_shown": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_quotes(case["pages"], case["questions"]), sort_keys=True))


main()
