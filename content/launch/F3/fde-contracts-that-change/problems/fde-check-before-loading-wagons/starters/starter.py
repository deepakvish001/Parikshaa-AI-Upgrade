import json


def check(answer, schema):
    # TODO: find every trouble, also deep inside
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = check(case["answer"], case["schema"])
        print(json.dumps(sorted(found, key=lambda x: (x["at"], x["what"])), sort_keys=True))


main()
