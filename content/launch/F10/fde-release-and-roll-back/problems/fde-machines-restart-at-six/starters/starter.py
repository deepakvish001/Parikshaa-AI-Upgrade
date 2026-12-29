import json


def health(machine, now, limits):
    # TODO: answer the keeper's two questions
    return {"alive": True, "ready": True, "waits_for": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(health(case["machine"], case["now"], case["limits"]), sort_keys=True))


main()
