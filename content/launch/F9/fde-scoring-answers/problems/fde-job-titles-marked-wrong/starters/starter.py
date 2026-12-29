import json
import unicodedata


def mark_titles(answers):
    # TODO: clean both sides, then compare
    return {"right": 0, "wrong": [], "rescued": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(mark_titles(case["answers"]), sort_keys=True))


main()
