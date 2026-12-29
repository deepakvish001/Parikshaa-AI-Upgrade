import json


def read_register(today, machines):
    # TODO: whole years, and who is insured today
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_register(case["today"], case["machines"]), sort_keys=True))


main()
