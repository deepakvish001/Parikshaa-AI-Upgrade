import json


def check(answer, schema):
    kinds = {"text": str, "whole": int, "yesno": bool, "list": list, "object": dict}
    found = []

    def look(value, rule, at):
        if value is None:
            if not rule.get("nullable"):
                found.append({"at": at, "what": "null"})
            return
        if type(value) is not kinds[rule["type"]]:
            found.append({"at": at, "what": "type"})
            return
        if rule["type"] == "list":
            for i, item in enumerate(value):
                look(item, rule["items"], f"{at}[{i}]")
        if rule["type"] == "object":
            for name in value:
                if name not in rule["fields"]:
                    found.append({"at": f"{at}.{name}" if at else name, "what": "type"})
            for name, inner in rule["fields"].items():
                place = f"{at}.{name}" if at else name
                if name in value:
                    look(value[name], inner, place)
                elif not inner.get("optional"):
                    found.append({"at": place, "what": "missing"})

    look(answer, schema, "")
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = check(case["answer"], case["schema"])
        print(json.dumps(sorted(found, key=lambda x: (x["at"], x["what"])), sort_keys=True))


main()
