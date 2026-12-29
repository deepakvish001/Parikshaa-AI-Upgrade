import inspect
import json


def describe(fn):
    kinds = {str: "string", int: "integer", float: "number", bool: "boolean", list: "array"}
    first = []
    for row in (inspect.getdoc(fn) or "").strip().splitlines():
        if not row.strip():
            break
        first.extend(row.split())
    parameters, required = {}, []
    for name, p in inspect.signature(fn).parameters.items():
        if name.startswith("_"):
            continue
        about = {"type": kinds.get(p.annotation, "any")}
        if p.default is inspect.Parameter.empty or not p.default:
            required.append(name)
        else:
            about["default"] = p.default
        parameters[name] = about
    return {"name": fn.__name__, "description": " ".join(first), "parameters": parameters, "required": required}


def main():
    for _ in range(int(input())):
        space = {}
        exec(json.loads(input()), space)
        fn = next(v for k, v in space.items() if k != "__builtins__")
        print(json.dumps(describe(fn), sort_keys=True))


main()
