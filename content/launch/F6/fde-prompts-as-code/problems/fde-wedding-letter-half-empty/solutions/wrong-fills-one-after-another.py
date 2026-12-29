import json
import re

PLACE = re.compile(r"\{([a-z_]+)\}")


def fill(template, values):
    missing = []
    for m in PLACE.finditer(template):
        name = m.group(1)
        value = values.get(name)
        if value is None or str(value).strip() == "":
            if name not in missing:
                missing.append(name)
    if missing:
        return {"text": None, "missing": missing}
    text = template
    for name, value in values.items():
        text = text.replace("{" + name + "}", str(value))
    return {"text": text, "missing": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(fill(case["template"], case["values"]), sort_keys=True))


main()
