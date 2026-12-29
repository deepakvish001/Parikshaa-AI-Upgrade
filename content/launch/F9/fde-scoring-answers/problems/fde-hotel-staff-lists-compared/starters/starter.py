import json


def wrong_lists(kinds, resumes):
    # TODO: compare every list in the way its field asks for
    return {field: [] for field in kinds}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(wrong_lists(case["kinds"], case["resumes"]), sort_keys=True))


main()
