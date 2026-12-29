import json


def settle(defaults, file, env):
    used = {}
    for name, default in defaults.items():
        if file.get(name) is not None:
            used[name] = {"value": file[name], "from": "file"}
        elif env.get(name) is not None:
            used[name] = {"value": env[name], "from": "env"}
        else:
            used[name] = {"value": default, "from": "default"}
    return used


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["defaults"], case["file"], case["env"]), sort_keys=True))


main()
