import json
import re


def unseen_ids(history, args):
    seen, said = {}, set()

    def walk(data):
        if isinstance(data, dict):
            for name, value in data.items():
                if isinstance(value, str):
                    seen.setdefault(name, set()).add(value)
                else:
                    walk(value)
        elif isinstance(data, list):
            for part in data:
                walk(part)

    for message in history:
        if message["from"] == "guest":
            said.update(w.lower() for w in re.findall(r"[A-Za-z0-9-]+", message["text"]))
        elif message["from"] == "tool" and message["ok"]:
            walk(message["data"])
        elif message["from"] == "model":
            walk(message.get("args"))
    out = []
    for field, value in args.items():
        if not field.endswith("_id"):
            continue
        known = seen.get(field, set())
        if value not in known and value.lower() not in said:
            out.append({"field": field, "value": value, "seen": sorted(known)})
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = unseen_ids(case["history"], case["args"])
        print(json.dumps(sorted(found, key=lambda x: x["field"]), sort_keys=True))


main()
