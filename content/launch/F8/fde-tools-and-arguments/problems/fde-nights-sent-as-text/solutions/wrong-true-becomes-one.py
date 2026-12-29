import json
import re


def repair_arguments(types, args):
    right = {"integer": int, "string": str, "boolean": bool}
    out = {"args": {}, "changed": [], "refused": []}
    for name, value in args.items():
        kind = types[name]
        if isinstance(value, right[kind]):
            out["args"][name] = value
            continue
        fixed = None
        text = value.strip() if isinstance(value, str) else None
        if kind == "integer":
            if text is not None and re.fullmatch(r"-?[0-9]+", text):
                fixed = int(text)
            elif isinstance(value, float) and value == int(value):
                fixed = int(value)
        elif kind == "string":
            if type(value) is int:
                fixed = str(value)
        elif text is not None and text.lower() in ("true", "false"):
            fixed = text.lower() == "true"
        if fixed is None:
            out["refused"].append(name)
        else:
            out["args"][name] = fixed
            out["changed"].append(name)
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = repair_arguments(case["types"], case["args"])
        for part in ("changed", "refused"):
            out[part] = sorted(out[part])
        print(json.dumps(out, sort_keys=True))


main()
