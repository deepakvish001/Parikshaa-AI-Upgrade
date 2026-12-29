import inspect
import json


def describe(fn):
    # TODO: name, description, parameters, required
    return {"name": fn.__name__, "description": "", "parameters": {}, "required": []}


def main():
    for _ in range(int(input())):
        space = {}
        exec(json.loads(input()), space)
        fn = next(v for k, v in space.items() if k != "__builtins__")
        print(json.dumps(describe(fn), sort_keys=True))


main()
