import json


def whom_to_call(tries):
    # TODO: the clients to call, with their lost orders
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(whom_to_call(case["tries"]), sort_keys=True))


main()
