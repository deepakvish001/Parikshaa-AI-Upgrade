import json


def settle(papers, ranks):
    # TODO: which paper decides each field, and who says something else
    return {field: {"value": None, "from": None, "against": []} for field in ranks}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["papers"], case["ranks"]), sort_keys=True))


main()
