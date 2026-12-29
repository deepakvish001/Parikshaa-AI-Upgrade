import json


def settle(defaults, file, env):
    used = {}
    for name, default in defaults.items():
        if name in env:
            used[name] = {"value": env[name], "from": "env"}
        elif name in file:
            used[name] = {"value": file[name], "from": "file"}
        else:
            used[name] = {"value": default, "from": "default"}
    return used


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["defaults"], case["file"], case["env"]), sort_keys=True))


main()
