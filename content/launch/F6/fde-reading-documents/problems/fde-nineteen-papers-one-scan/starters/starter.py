import json


def kinds_of(pages, titles):
    # TODO: one kind for each page
    return ["unknown" for page in pages]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(kinds_of(case["pages"], case["titles"]), sort_keys=True))


main()
