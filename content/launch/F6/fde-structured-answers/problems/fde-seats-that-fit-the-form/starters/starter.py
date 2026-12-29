import json


def check_request(request, fields):
    # TODO: the first problem of every field, then the unknown keys
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_request(case["request"], case["fields"]), sort_keys=True))


main()
