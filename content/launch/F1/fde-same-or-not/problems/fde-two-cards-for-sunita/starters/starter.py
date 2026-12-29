import json


def merge_cards(copies):
    # TODO: choose every field by its own rule
    return {"name": None, "phone": None, "email": None, "since": None, "may_message": None, "from": {"name": None, "phone": None, "email": None}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(merge_cards(case["copies"]), sort_keys=True))


main()
