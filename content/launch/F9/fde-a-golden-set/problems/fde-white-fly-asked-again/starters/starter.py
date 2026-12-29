import json


def keep_one(questions):
    # TODO: keep one of each different question
    return []


def main():
    for _ in range(int(input())):
        print(json.dumps(keep_one(json.loads(input())), sort_keys=True))


main()
