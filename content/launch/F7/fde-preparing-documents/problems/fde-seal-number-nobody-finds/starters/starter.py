import json

ALIKE = ["0OQ", "1Il", "5S", "8B", "2Z"]


def read_codes(text, codes):
    # TODO: put a word right only when the list leaves no doubt
    return {"text": text, "ask": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_codes(case["text"], case["codes"]), sort_keys=True))


main()
