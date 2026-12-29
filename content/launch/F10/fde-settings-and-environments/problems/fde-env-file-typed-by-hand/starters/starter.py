import json


def read_env(rules, env):
    # TODO: turn each text into a value, or note its trouble
    return {"values": {}, "troubles": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_env(case["rules"], case["env"]), sort_keys=True))


main()
