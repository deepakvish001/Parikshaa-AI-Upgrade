import ast
import json

KIND = {"str": "string", "int": "integer", "float": "number", "bool": "boolean", "list": "array"}

for _ in range(int(input())):
    fn = ast.parse(json.loads(input())).body[0]
    first = []
    for row in (ast.get_docstring(fn, clean=False) or "").strip().split("\n"):
        if not row.strip():
            break
        first += row.split()
    plain = fn.args.args
    pairs = list(zip(plain, [None] * (len(plain) - len(fn.args.defaults)) + fn.args.defaults))
    pairs += list(zip(fn.args.kwonlyargs, fn.args.kw_defaults))
    card = {"name": fn.name, "description": " ".join(first), "parameters": {}, "required": []}
    for arg, default in pairs:
        if arg.arg[0] == "_":
            continue
        about = {"type": KIND[arg.annotation.id] if arg.annotation else "any"}
        if default is None:
            card["required"].append(arg.arg)
        else:
            about["default"] = ast.literal_eval(default)
        card["parameters"][arg.arg] = about
    print(json.dumps(card, sort_keys=True))
