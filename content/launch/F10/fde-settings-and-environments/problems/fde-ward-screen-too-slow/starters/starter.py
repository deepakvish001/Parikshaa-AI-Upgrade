import json


def settle(defaults, file, env):
    # TODO: find the value in use for each setting, and its place
    return {name: {"value": v, "from": "default"} for name, v in defaults.items()}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["defaults"], case["file"], case["env"]), sort_keys=True))


main()
